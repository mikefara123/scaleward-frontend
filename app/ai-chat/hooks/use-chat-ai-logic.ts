import { COOKIE_TOKEN_NAME } from "@constants/auth";
import { CookieStore } from "@lib/cookie-store";
import { useGetProfile } from "@profile/_hooks";
import queryKeys from "@services/query-keys";
import { useProjectStore } from "@store/useProjectStore";
import { useQueryClient } from "@tanstack/react-query";
import { useCallback, useEffect, useRef, useState } from "react";
import useWebSocket from "react-use-websocket";
import { toast } from "sonner";
import {
  AI_AGENT_CONFIG,
  ERROR_MESSAGES,
  MESSAGE_TYPES,
  PERFORMANCE_CONFIG,
  RECONNECTION_CONFIG,
  WS_CLOSE_CODES,
  WS_CONFIG,
} from "../constants";
import type {
  AssistantMessage,
  AssistantProcessingMessage,
  AssistantStreamingChunkMessage,
  AssistantStreamingMessage,
  ChatMessage,
  ConnectionStatus,
  ErrorMessage,
  FunctionCallMessage,
  HistoryMessage,
  OutgoingChatMessage,
  ProcessingEvent,
  ThinkingMessage,
  ThinkingStoppedMessage,
  UseChatAiLogicReturn,
  UserMessage,
  WebSocketMessage,
} from "../types";

export const useChatAiLogic = (): UseChatAiLogicReturn => {
  const { data: profileData } = useGetProfile();
  const { activeProject, setActiveProject } = useProjectStore();
  const queryClient = useQueryClient();

  // ============================================
  // CORE STATE
  // ============================================

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [processingEvents, setProcessingEvents] = useState<ProcessingEvent[]>(
    []
  );
  const [connectionStatus, setConnectionStatus] =
    useState<ConnectionStatus>("disconnected");
  const [isThinking, setIsThinking] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isHistoryEnd, setIsHistoryEnd] = useState(false);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [currentRequestId, setCurrentRequestId] = useState<string | null>(null);

  // ============================================
  // REFS (Non-reactive values)
  // ============================================

  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const reconnectAttemptsRef = useRef(0);
  const pingIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // ============================================
  // WEBSOCKET URL CONSTRUCTION
  // ============================================

  const [wsUrl, setWsUrl] = useState<string | null>(null);
  const token = CookieStore.get(COOKIE_TOKEN_NAME);

  useEffect(() => {
    if (profileData?.result?.id && token) {
      // Build session ID: playground_{userId}_{agentId}_{projectId|project_not_indicated}
      const userId = profileData.result.id;
      const agentId = AI_AGENT_CONFIG.AGENT_ID;
      const projectId = activeProject?.id || "project_not_indicated";

      const sessionId = `playground_${userId}_${agentId}_project_not_indicated`;
      const baseWsUrl = `${WS_CONFIG.BASE_URL}${WS_CONFIG.WS_PATH}/${sessionId}/`;
      setWsUrl(`${baseWsUrl}?bearer=${token}`);
    }
  }, [profileData, token, activeProject]);

  // ============================================
  // WEBSOCKET CONNECTION
  // ============================================

  const {
    sendMessage: sendWsMessage,
    lastMessage,
    readyState,
  } = useWebSocket(wsUrl, {
    onOpen: () => {
      console.log("✅ WebSocket connected");
      setConnectionStatus("connected");
      reconnectAttemptsRef.current = 0;

      // Request initial history
      sendWsMessage(
        JSON.stringify({
          type: MESSAGE_TYPES.REQUEST_HISTORY,
          page: 1,
          page_size: PERFORMANCE_CONFIG.HISTORY_PAGE_SIZE,
        })
      );

      // Start ping interval for connection health monitoring
      pingIntervalRef.current = setInterval(() => {
        if (readyState === 1) {
          sendWsMessage(JSON.stringify({ type: MESSAGE_TYPES.PING }));
        }
      }, PERFORMANCE_CONFIG.PING_INTERVAL);
    },
    onClose: (event) => {
      console.log("❌ WebSocket disconnected", event.code);
      setConnectionStatus("disconnected");
      handleConnectionClose(event);

      // Clear ping interval
      if (pingIntervalRef.current) {
        clearInterval(pingIntervalRef.current);
        pingIntervalRef.current = null;
      }
    },
    onError: (error) => {
      console.error("🔴 WebSocket error", error);
      setConnectionStatus("error");
    },
    shouldReconnect: () => false, // Manual reconnection control
  });

  // ============================================
  // MESSAGE HANDLERS - Individual Types
  // ============================================

  /**
   * Invalidate queries based on completed function calls
   */
  const handleQueryInvalidation = useCallback(
    async (functionName: string) => {
      switch (functionName) {
        case "create_request_with_tasks":
          // Invalidate requests list
          queryClient.invalidateQueries({
            queryKey: [queryKeys.requests.list],
          });
          // Invalidate requests statistics
          queryClient.invalidateQueries({
            queryKey: [queryKeys.requests.statistics],
          });
          console.log(
            "✅ Invalidated requests list and statistics after create_request_with_tasks"
          );
          break;

        case "create_project":
          // Invalidate and refetch projects
          await queryClient.invalidateQueries({
            queryKey: [queryKeys.projects.list],
          });

          // Wait for refetch to complete
          await queryClient.refetchQueries({
            queryKey: [queryKeys.projects.list],
          });

          // Get the updated projects data from cache
          const projectsData = queryClient.getQueryData([
            queryKeys.projects.list,
          ]) as any;

          // Set the first project as active (assuming it's the newly created one)
          if (projectsData?.result && projectsData.result.length > 0) {
            setActiveProject(projectsData.result[0]);
            console.log(
              "✅ Invalidated projects and activated newly created project"
            );
          }
          break;

        // Add more function names here as needed
        default:
          break;
      }
    },
    [queryClient, setActiveProject]
  );

  const handleUserMessage = useCallback((data: UserMessage) => {
    const userMsg: ChatMessage = {
      message_id: `user-${data.timestamp}`,
      type: "user_message",
      content: data.message,
      timestamp: data.timestamp,
      user_info: {
        id: data.user_info.id,
        username: data.user_info.username,
        email: data.user_info.email,
      },
    };

    setMessages((prev) => {
      // Deduplicate by ID
      if (prev.some((msg) => msg.message_id === userMsg.message_id))
        return prev;
      return [...prev, userMsg];
    });
  }, []);

  const handleThinkingMessage = useCallback((data: ThinkingMessage) => {
    setIsThinking(true);
    setProcessingEvents((prev) => [
      ...prev.filter((e) => e.type !== "thinking"),
      {
        id: `thinking-${Date.now()}`,
        type: "thinking",
        message: `Thinking${data.dots}`,
        timestamp: data.timestamp,
      },
    ]);
  }, []);

  const handleThinkingStoppedMessage = useCallback(
    (data: ThinkingStoppedMessage) => {
      setIsThinking(false);
      setProcessingEvents([]);
    },
    []
  );

  const handleProcessingMessage = useCallback(
    (data: AssistantProcessingMessage) => {
      if (data.status === "started") {
        setIsThinking(false);
        setIsProcessing(true);
        // Clear all thinking events and non-function events, keep only function calls
        setProcessingEvents((prev) => [
          ...prev.filter(
            (e) => e.type === "function_call" && e.status !== "completed"
          ),
          {
            id: `processing-${data.run_id}`,
            type: "assistant_processing",
            status: "started",
            message: data.message,
            timestamp: data.timestamp,
          },
        ]);
      } else if (data.status === "completed") {
        setProcessingEvents((prev) =>
          prev.filter((e) => e.id !== `processing-${data.run_id}`)
        );
      }
    },
    []
  );

  const handleFunctionCallMessage = useCallback(
    (data: FunctionCallMessage) => {
      const eventId = `function-${data.function_name}-${data.timestamp}`;

      if (data.status === "started") {
        setProcessingEvents(
          (prev) =>
            [
              ...prev,
              {
                id: eventId,
                type: "function_call",
                status: "started",
                message: `Executing ${data.function_name}...`,
                function_name: data.function_name,
                progress: data.progress,
                timestamp: data.timestamp,
              },
            ] as ProcessingEvent[]
        );
      } else if (data.status === "completed") {
        setProcessingEvents((prev) =>
          prev.map((event) =>
            event.function_name === data.function_name
              ? {
                  ...event,
                  status: "completed" as const,
                  message:
                    data.result_summary || `${data.function_name} completed`,
                  execution_time: data.execution_time,
                }
              : event
          )
        );

        // Invalidate requests query when create_request_with_tasks completes
        handleQueryInvalidation(data.function_name);

        // Remove completed function call after 2 seconds
        setTimeout(() => {
          setProcessingEvents((prev) => prev.filter((e) => e.id !== eventId));
        }, 2000);
      }
    },
    [handleQueryInvalidation]
  );

  const handleStreamingStartMessage = useCallback(
    (data: AssistantStreamingMessage) => {
      setIsThinking(false);
      setIsProcessing(true);
      // Clear all thinking events and add streaming status
      setProcessingEvents([
        {
          id: `streaming-${Date.now()}`,
          type: "assistant_processing",
          status: "streaming",
          message: data.message || "Streaming response...",
          timestamp: data.timestamp,
        },
      ]);
    },
    []
  );

  const handleStreamingChunkMessage = useCallback(
    (data: AssistantStreamingChunkMessage) => {
      setMessages((prev) => {
        // Find existing streaming message
        const streamingIndex = prev.findIndex(
          (msg) =>
            msg.message_id?.startsWith("streaming-") &&
            msg.type === "assistant_message" &&
            msg.metadata?.is_streaming
        );

        if (streamingIndex >= 0) {
          // Update existing streaming message
          const updated = [...prev];
          updated[streamingIndex] = {
            ...updated[streamingIndex],
            content: data.accumulated_text,
            metadata: {
              ...updated[streamingIndex].metadata,
              is_streaming: !data.is_complete,
              is_final: false,
            },
          };
          return updated;
        } else {
          // Create new streaming message
          return [
            ...prev,
            {
              message_id: `streaming-${Date.now()}`,
              type: "assistant_message",
              content: data.accumulated_text,
              timestamp: data.timestamp,
              metadata: {
                is_streaming: !data.is_complete,
                is_final: false,
              },
            },
          ];
        }
      });

      // Clear all processing states when streaming is complete
      if (data.is_complete) {
        setIsThinking(false);
        setIsProcessing(false);
        setProcessingEvents([]);
      }
    },
    []
  );

  const handleAssistantMessage = useCallback((data: AssistantMessage) => {
    const isFinalResponse = data.metadata?.is_final !== false;

    if (isFinalResponse) {
      setIsThinking(false);
      setIsProcessing(false);
      setProcessingEvents([]);
      setCurrentRequestId(null); // Clear request tracking

      const isStreamingComplete = data.metadata?.streaming_complete;

      if (isStreamingComplete) {
        // Replace streaming message with final message
        setMessages((prev) => {
          const streamingIndex = prev.findIndex(
            (msg) =>
              msg.message_id?.startsWith("streaming-") &&
              msg.type === "assistant_message" &&
              msg.metadata?.is_streaming !== undefined
          );

          if (streamingIndex >= 0) {
            const updated = [...prev];
            updated[streamingIndex] = {
              message_id: `assistant-${Date.now()}`,
              type: "assistant_message",
              content: data.message,
              timestamp: data.timestamp,
              metadata: {
                ...data.metadata,
                is_streaming: false,
                is_final: true,
              },
            };
            return updated;
          } else {
            // No streaming message found, add new one
            return [
              ...prev,
              {
                message_id: `assistant-${Date.now()}`,
                type: "assistant_message",
                content: data.message,
                timestamp: data.timestamp,
                metadata: data.metadata,
              },
            ];
          }
        });
      } else {
        // Non-streaming message, just add it
        setMessages((prev) => [
          ...prev,
          {
            message_id: `assistant-${Date.now()}`,
            type: "assistant_message",
            content: data.message,
            timestamp: data.timestamp,
            metadata: data.metadata,
          },
        ]);
      }
    }
  }, []);

  const handleErrorMessage = useCallback((data: ErrorMessage) => {
    console.error("🔴 WebSocket error message:", data.message);
    setIsThinking(false);
    setIsProcessing(false);
    setProcessingEvents([]);
    setCurrentRequestId(null);

    toast.error(data.message || "An error occurred. Please try again.");
  }, []);

  const handleHistoryMessage = useCallback(
    (data: HistoryMessage) => {
      if (data.is_history_end) setIsHistoryEnd(true);

      setMessages((prev) => {
        // Merge with existing messages, deduplicate by ID
        const messageMap = new Map(prev.map((msg) => [msg.message_id, msg]));

        data.messages.forEach((msg) => {
          // Server sends "message" field, we need to map it to "content" for UI
          const rawMsg = msg as any;
          const content = rawMsg.message || msg.content || "";

          // For assistant messages, use timestamp as message_id to ensure uniqueness
          const messageId =
            msg.type === "assistant_message"
              ? `assistant-${msg.timestamp}`
              : msg.message_id;

          if (!messageMap.has(messageId)) {
            // Transform history message to match UI ChatMessage structure
            const transformedMsg: ChatMessage = {
              message_id: messageId,
              type: msg.type,
              content: content,
              timestamp: msg.timestamp,
              metadata: msg.metadata, // Use metadata as-is from server (includes is_historical)
              user_info: msg.user_info,
            };
            messageMap.set(messageId, transformedMsg);
          }
        });

        // Sort by timestamp
        const merged = Array.from(messageMap.values());
        merged.sort(
          (a, b) =>
            new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
        );

        return merged;
      });

      // Mark initial load as complete
      if (isInitialLoad) {
        setIsInitialLoad(false);
      }
    },
    [isInitialLoad]
  );

  // ============================================
  // MESSAGE HANDLER ROUTER
  // ============================================

  useEffect(() => {
    if (lastMessage !== null) {
      try {
        const data: WebSocketMessage = JSON.parse(lastMessage.data);
        handleWebSocketMessage(data);
      } catch (error) {
        console.error("Failed to parse WebSocket message", error);
      }
    }
  }, [lastMessage]);

  const handleWebSocketMessage = useCallback(
    (data: WebSocketMessage) => {
      // Check request ID to prevent old message processing
      if ("request_id" in data) {
        const requestId = (data as { request_id?: string }).request_id;
        if (
          currentRequestId &&
          requestId &&
          requestId !== currentRequestId &&
          data.type !== MESSAGE_TYPES.REQUEST_STARTED
        ) {
          console.warn(`⚠️ Ignoring old request ${requestId}`);
          return;
        }
      }

      // Route to handlers based on message type
      switch (data.type) {
        case MESSAGE_TYPES.CONNECTION_ESTABLISHED:
          console.log("🔗 Connected:", data.session_id);
          break;

        case MESSAGE_TYPES.REQUEST_STARTED:
          setCurrentRequestId(data.request_id);
          console.log("🚀 Request started:", data.request_id);
          break;

        case MESSAGE_TYPES.USER_MESSAGE:
          handleUserMessage(data);
          break;

        case MESSAGE_TYPES.THINKING:
          handleThinkingMessage(data);
          break;

        case MESSAGE_TYPES.THINKING_STOPPED:
          handleThinkingStoppedMessage(data);
          break;

        case MESSAGE_TYPES.ASSISTANT_PROCESSING:
          handleProcessingMessage(data);
          break;

        case MESSAGE_TYPES.FUNCTION_CALL:
          handleFunctionCallMessage(data);
          break;

        case MESSAGE_TYPES.ASSISTANT_STREAMING:
          handleStreamingStartMessage(data);
          break;

        case MESSAGE_TYPES.ASSISTANT_STREAMING_CHUNK:
          handleStreamingChunkMessage(data); // CRITICAL for streaming
          break;

        case MESSAGE_TYPES.ASSISTANT_MESSAGE:
          handleAssistantMessage(data);
          break;

        case MESSAGE_TYPES.ERROR:
          handleErrorMessage(data);
          break;

        case MESSAGE_TYPES.HISTORY:
          handleHistoryMessage(data);
          break;

        case MESSAGE_TYPES.PONG:
          console.log("🏓 Pong received");
          break;

        default:
          console.warn("Unknown message type:", data);
      }
    },
    [
      currentRequestId,
      handleUserMessage,
      handleThinkingMessage,
      handleThinkingStoppedMessage,
      handleProcessingMessage,
      handleFunctionCallMessage,
      handleStreamingStartMessage,
      handleStreamingChunkMessage,
      handleAssistantMessage,
      handleErrorMessage,
      handleHistoryMessage,
    ]
  );

  // ============================================
  // CONNECTION MANAGEMENT
  // ============================================

  const handleConnectionClose = useCallback((event: CloseEvent) => {
    setIsThinking(false);
    setIsProcessing(false);
    setProcessingEvents([]);

    // Handle specific close codes
    switch (event.code) {
      case WS_CLOSE_CODES.UNAUTHORIZED:
        setConnectionStatus("error");
        toast.error(ERROR_MESSAGES.AUTHENTICATION_FAILED);
        setTimeout(() => {
          window.location.href = "/login";
        }, 2000);
        break;

      case WS_CLOSE_CODES.FORBIDDEN:
        setConnectionStatus("error");
        toast.error(ERROR_MESSAGES.ACCESS_DENIED);
        break;

      case WS_CLOSE_CODES.BAD_REQUEST:
        setConnectionStatus("error");
        toast.error(ERROR_MESSAGES.INVALID_REQUEST);
        break;

      case WS_CLOSE_CODES.NORMAL_CLOSURE:
      case WS_CLOSE_CODES.GOING_AWAY:
        console.log("WebSocket closed normally");
        break;

      case WS_CLOSE_CODES.ABNORMAL_CLOSURE:
        setConnectionStatus("error");
        toast.error(ERROR_MESSAGES.CONNECTION_FAILED);
        break;

      default:
        // Attempt reconnection for other errors
        attemptReconnection();
    }
  }, []);

  const attemptReconnection = useCallback(() => {
    if (reconnectAttemptsRef.current >= RECONNECTION_CONFIG.MAX_ATTEMPTS) {
      setConnectionStatus("error");
      toast.error(ERROR_MESSAGES.CONNECTION_FAILED);
      return;
    }

    // Calculate exponential backoff delay
    const delay = Math.min(
      RECONNECTION_CONFIG.BASE_DELAY *
        Math.pow(
          RECONNECTION_CONFIG.BACKOFF_MULTIPLIER,
          reconnectAttemptsRef.current
        ),
      RECONNECTION_CONFIG.MAX_DELAY
    );

    setConnectionStatus("connecting");

    reconnectTimeoutRef.current = setTimeout(() => {
      reconnectAttemptsRef.current += 1;
      console.log(
        `🔄 Reconnection attempt ${reconnectAttemptsRef.current}/${RECONNECTION_CONFIG.MAX_ATTEMPTS}`
      );

      // Trigger reconnection by updating wsUrl state
      setWsUrl((prev) => prev);
    }, delay);
  }, []);

  // ============================================
  // SEND MESSAGE FUNCTION
  // ============================================

  const sendMessage = useCallback(
    (message: string): boolean => {
      if (!message.trim()) {
        console.warn("Empty message, not sending");
        return false;
      }

      if (readyState !== 1) {
        toast.error(ERROR_MESSAGES.CONNECTION_NOT_READY);
        return false;
      }

      const messageData: OutgoingChatMessage = {
        type: MESSAGE_TYPES.CHAT_MESSAGE,
        message: message.trim(),
        agent_id: AI_AGENT_CONFIG.AGENT_ID, // Use configured agent ID
      };

      try {
        sendWsMessage(JSON.stringify(messageData));
        console.log("📤 Message sent:", message.substring(0, 50) + "...");
        return true;
      } catch (error) {
        console.error("Failed to send message", error);
        toast.error(ERROR_MESSAGES.MESSAGE_SEND_FAILED);
        return false;
      }
    },
    [readyState, sendWsMessage]
  );

  // ============================================
  // UTILITY FUNCTIONS
  // ============================================

  const clearMessages = useCallback(() => {
    setMessages([]);
    setProcessingEvents([]);
    setIsThinking(false);
    setIsProcessing(false);
    setCurrentRequestId(null);
  }, []);

  const resetThread = useCallback(() => {
    if (readyState !== 1) {
      toast.error(ERROR_MESSAGES.CONNECTION_NOT_READY);
      return;
    }

    const resetData = {
      type: MESSAGE_TYPES.RESET_THREAD,
      agent_id: AI_AGENT_CONFIG.AGENT_ID,
    };

    try {
      sendWsMessage(JSON.stringify(resetData));
      clearMessages();
      toast.success("Conversation cleared");
    } catch (error) {
      console.error("Failed to reset thread", error);
      toast.error("Failed to clear conversation");
    }
  }, [readyState, sendWsMessage, clearMessages]);

  // ============================================
  // CLEANUP AND PERFORMANCE
  // ============================================

  useEffect(() => {
    return () => {
      // Clear all timers
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
      if (pingIntervalRef.current) {
        clearInterval(pingIntervalRef.current);
      }

      // Limit message history for memory management
      if (messages.length > PERFORMANCE_CONFIG.MAX_MESSAGE_HISTORY) {
        setMessages((prev) =>
          prev.slice(-PERFORMANCE_CONFIG.CLEANUP_THRESHOLD)
        );
      }
    };
  }, [messages.length]);

  // ============================================
  // RETURN HOOK INTERFACE
  // ============================================

  const isReady = readyState === 1;
  const isConnected = connectionStatus === "connected";

  return {
    messages,
    processingEvents,
    sendMessage,
    isHistoryEnd,
    isThinking,
    isProcessing,
    isReady,
    isInitialLoad,
    connectionStatus,
    isConnected,
    clearMessages,
    resetThread,
  };
};
