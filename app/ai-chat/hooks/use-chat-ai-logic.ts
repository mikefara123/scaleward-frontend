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
  ChatMessage,
  ConnectionStatus,
  ErrorMessage,
  FunctionCallCompletedMessage,
  FunctionCallStartedMessage,
  HistoryMessage,
  OutgoingChatMessage,
  ProcessingEvent,
  ProcessingStartedMessage,
  StreamChunkMessage,
  StreamCompleteMessage,
  UseChatAiLogicReturn,
  UserMessage,
  WebSocketMessage,
} from "../types";

// ============================================
// UTILITY FUNCTIONS
// ============================================

const getFunctionDisplayName = (
  functionName: string
): {
  executing: string;
  completed: string;
  failed: string;
} => {
  const functionMessages: Record<
    string,
    { executing: string; completed: string; failed: string }
  > = {
    // Task & Request Management
    get_project_overview: {
      executing: "Fetching project overview...",
      completed: "Project overview retrieved",
      failed: "Failed to fetch project overview",
    },
    get_tasks: {
      executing: "Fetching tasks...",
      completed: "Tasks retrieved successfully",
      failed: "Failed to fetch tasks",
    },
    get_requests: {
      executing: "Fetching requests...",
      completed: "Requests retrieved successfully",
      failed: "Failed to fetch requests",
    },
    get_task_by_id: {
      executing: "Fetching task details...",
      completed: "Task details retrieved",
      failed: "Failed to fetch task details",
    },
    get_request_by_id: {
      executing: "Fetching request details...",
      completed: "Request details retrieved",
      failed: "Failed to fetch request details",
    },
    search_tasks_and_requests: {
      executing: "Searching tasks and requests...",
      completed: "Search completed",
      failed: "Search failed",
    },
    get_user_tasks: {
      executing: "Fetching your tasks...",
      completed: "Your tasks retrieved",
      failed: "Failed to fetch your tasks",
    },
    create_request: {
      executing: "Creating request...",
      completed: "Request created successfully",
      failed: "Failed to create request",
    },
    create_task: {
      executing: "Creating task...",
      completed: "Task created successfully",
      failed: "Failed to create task",
    },
    create_request_with_tasks: {
      executing: "Creating request with tasks...",
      completed: "Request and tasks created successfully",
      failed: "Failed to create request with tasks",
    },
    request_update: {
      executing: "Updating request...",
      completed: "Request updated successfully",
      failed: "Failed to update request",
    },
    request_cancel: {
      executing: "Cancelling request...",
      completed: "Request cancelled successfully",
      failed: "Failed to cancel request",
    },

    check_user_credits: {
      executing: "Checking your credits...",
      completed: "Credits checked",
      failed: "Failed to check credits",
    },

    // User & Project Management
    get_session_context: {
      executing: "Fetching session information...",
      completed: "Session information retrieved",
      failed: "Failed to fetch session information",
    },
    check_user_has_project: {
      executing: "Checking project status...",
      completed: "Project status checked",
      failed: "Failed to check project status",
    },
    create_project: {
      executing: "Creating project...",
      completed: "Project created successfully",
      failed: "Failed to create project",
    },
    update_project: {
      executing: "Updating project...",
      completed: "Project updated successfully",
      failed: "Failed to update project",
    },
    get_onboarding_status: {
      executing: "Checking onboarding status...",
      completed: "Onboarding status retrieved",
      failed: "Failed to check onboarding status",
    },
    update_project_stack: {
      executing: "Updating project stack...",
      completed: "Project stack updated",
      failed: "Failed to update project stack",
    },
    check_website_stack: {
      executing: "Analyzing website stack...",
      completed: "Website stack analyzed",
      failed: "Failed to analyze website stack",
    },
    store_source_code_access: {
      executing: "Storing source code access...",
      completed: "Source code access stored",
      failed: "Failed to store source code access",
    },
    check_github_repo_access: {
      executing: "Checking GitHub repository access...",
      completed: "GitHub access verified",
      failed: "Failed to check GitHub access",
    },
    initiate_github_oauth: {
      executing: "Initiating GitHub authentication...",
      completed: "GitHub authentication initiated",
      failed: "Failed to initiate GitHub authentication",
    },
    check_github_oauth_status: {
      executing: "Checking GitHub authentication status...",
      completed: "GitHub authentication status checked",
      failed: "Failed to check GitHub authentication",
    },
    get_github_service_account_info: {
      executing: "Fetching GitHub service account info...",
      completed: "GitHub account info retrieved",
      failed: "Failed to fetch GitHub account info",
    },
    schedule_expert_meeting: {
      executing: "Scheduling expert meeting...",
      completed: "Meeting scheduled successfully",
      failed: "Failed to schedule meeting",
    },
    provide_fallback_estimation: {
      executing: "Providing estimation...",
      completed: "Estimation provided",
      failed: "Failed to provide estimation",
    },
  };

  return (
    functionMessages[functionName] || {
      executing: `Executing ${functionName.replace(/_/g, " ")}...`,
      completed: `${functionName.replace(/_/g, " ")} completed`,
      failed: `${functionName.replace(/_/g, " ")} failed`,
    }
  );
};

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
  const [streamingMessageId, setStreamingMessageId] = useState<string | null>(
    null
  );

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
    onMessage: () => {
      // Message handling is done via lastMessage
    },
    onClose: (event) => {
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
      console.log("🔄 Invalidating queries for function:", functionName);
      switch (functionName) {
        case "create_request_with_tasks":
        case "cancel_request":
        case "request_update":
          // Invalidate and refetch requests list
          await queryClient.invalidateQueries({
            queryKey: [queryKeys.requests.list],
          });
          await queryClient.refetchQueries({
            queryKey: [queryKeys.requests.list],
          });

          // Invalidate and refetch requests statistics
          await queryClient.invalidateQueries({
            queryKey: [queryKeys.requests.statistics],
          });
          await queryClient.refetchQueries({
            queryKey: [queryKeys.requests.statistics],
          });
          await queryClient.refetchQueries({
            queryKey: [queryKeys.billings.paymentInfo],
          });
          break;

        case "create_project":
        case "update_project":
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
      type: data.type,
      role: "user",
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

  const handleProcessingStartedMessage = useCallback(
    (data: ProcessingStartedMessage) => {
      setIsThinking(true);
      setIsProcessing(false);
      setProcessingEvents([
        {
          id: `thinking-${data.message_id}`,
          type: "processing_started",
          status: "started",
          message: "Thinking...",
          timestamp: data.timestamp,
        },
      ]);
    },
    []
  );

  const handleStreamChunkMessage = useCallback((data: StreamChunkMessage) => {
    // Clear thinking state and processing events when first chunk arrives
    setIsThinking(false);
    setIsProcessing(true);
    setProcessingEvents([]);

    // Track the currently streaming message
    setStreamingMessageId(data.message_id);

    setMessages((prev) => {
      const streamingIndex = prev.findIndex(
        (msg) => msg.message_id === data.message_id
      );

      const streamMessage: ChatMessage = {
        message_id: data.message_id,
        type: "stream_chunk",
        role: "assistant",
        content: data.accumulated || data.content || data.message,
        timestamp: data.timestamp,
      };

      if (streamingIndex >= 0) {
        // Update existing streaming message with accumulated content
        const updated = [...prev];
        updated[streamingIndex] = streamMessage;
        return updated;
      } else {
        // Create new streaming message
        return [...prev, streamMessage];
      }
    });
  }, []);

  const handleStreamCompleteMessage = useCallback(
    (data: StreamCompleteMessage) => {
      setIsThinking(false);
      setIsProcessing(false);
      setProcessingEvents([]);
      setCurrentRequestId(null);

      // If structured_data exists, attach it to the last assistant message
      if (data.structured_data && streamingMessageId) {
        setMessages((prev) => {
          // Find the last assistant message to add structured_data
          const lastAssistantIndex = [...prev]
            .reverse()
            .findIndex((msg) => msg.role === "assistant");
          const resolvedIndex =
            lastAssistantIndex >= 0 ? prev.length - 1 - lastAssistantIndex : -1;
          if (resolvedIndex >= 0) {
            const updated = [...prev];
            updated[resolvedIndex] = {
              ...updated[resolvedIndex],
              structured_data: data.structured_data,
            };
            return updated;
          }
          return prev;
        });
      }
    },
    [streamingMessageId]
  );

  const handleFunctionCallStarted = useCallback(
    (data: FunctionCallStartedMessage) => {
      const eventId = `function-${data.message_id}`;
      const displayMessages = getFunctionDisplayName(data.function_name);

      setProcessingEvents(
        (prev) =>
          [
            ...prev,
            {
              id: eventId,
              type: "function_call_started",
              status: "started",
              message: displayMessages.executing,
              message_id: data.message_id,
              function_name: data.function_name,
              timestamp: data.timestamp,
            },
          ] as ProcessingEvent[]
      );
    },
    []
  );

  const handleFunctionCallCompleted = useCallback(
    (data: FunctionCallCompletedMessage) => {
      const eventId = `function-${data.message_id}`;
      const displayMessages = getFunctionDisplayName(data.function_name);

      setProcessingEvents((prev) =>
        prev.map((event) =>
          event.message_id === data.message_id
            ? {
                ...event,
                type: "function_call_completed",
                status: data.result.status === "success" ? "success" : "failed",
                message:
                  data.result.status === "success"
                    ? displayMessages.completed
                    : displayMessages.failed,
                result: data.result,
                timestamp: data.timestamp,
              }
            : event
        )
      );

      // Invalidate requests query when function completes successfully
      if (data.result.status === "success") {
        handleQueryInvalidation(data.function_name);
      }

      // Remove completed function call after 2 seconds
      setTimeout(() => {
        setProcessingEvents((prev) => prev.filter((e) => e.id !== eventId));
      }, 2000);
    },
    [handleQueryInvalidation]
  );

  const handleAssistantMessage = useCallback((data: AssistantMessage) => {
    setIsThinking(false);
    setIsProcessing(false);
    setProcessingEvents([]);
    setCurrentRequestId(null);
    setStreamingMessageId(null);

    // Add assistant message
    setMessages((prev) => [
      ...prev,
      {
        message_id: `assistant-${Date.now()}`,
        type: "assistant",
        role: "assistant",
        content: data.message,
        timestamp: data.timestamp,
      },
    ]);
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
            msg.type === "assistant"
              ? `assistant-${msg.timestamp}`
              : msg.message_id;

          if (!messageMap.has(messageId)) {
            // Transform history message to match UI ChatMessage structure
            const transformedMsg: ChatMessage = {
              message_id: messageId,
              type: msg.type,
              role: msg.role,
              content: content,
              timestamp: msg.timestamp,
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
          break;

        case MESSAGE_TYPES.REQUEST_STARTED:
          setCurrentRequestId(data.request_id);
          break;

        case MESSAGE_TYPES.USER_MESSAGE:
          handleUserMessage(data);
          break;

        case MESSAGE_TYPES.PROCESSING_STARTED:
          handleProcessingStartedMessage(data);
          break;

        case MESSAGE_TYPES.STREAM_CHUNK:
          handleStreamChunkMessage(data);
          break;

        case MESSAGE_TYPES.STREAM_COMPLETE:
          handleStreamCompleteMessage(data);
          break;

        case MESSAGE_TYPES.FUNCTION_CALL_STARTED:
          handleFunctionCallStarted(data);
          break;

        case MESSAGE_TYPES.FUNCTION_CALL_COMPLETED:
          handleFunctionCallCompleted(data);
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
          break;

        default:
          console.warn("Unknown message type:", data);
      }
    },
    [
      currentRequestId,
      handleUserMessage,
      handleProcessingStartedMessage,
      handleStreamChunkMessage,
      handleStreamCompleteMessage,
      handleFunctionCallStarted,
      handleFunctionCallCompleted,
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
        return true;
      } catch (error) {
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
    setStreamingMessageId(null);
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
    streamingMessageId,
  };
};
