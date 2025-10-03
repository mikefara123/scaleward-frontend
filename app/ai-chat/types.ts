// ============================================
// WEBSOCKET MESSAGE TYPES (Server → Client)
// ============================================

export type WebSocketMessage =
  | ConnectionEstablishedMessage
  | RequestStartedMessage
  | UserMessage
  | ThinkingMessage
  | ThinkingStoppedMessage
  | AssistantProcessingMessage
  | FunctionCallMessage
  | AssistantStreamingMessage
  | AssistantStreamingChunkMessage
  | AssistantMessage
  | ErrorMessage
  | PongMessage
  | HistoryMessage;

export type ConnectionEstablishedMessage = {
  type: "connection_established";
  session_id: string;
  user_id: number;
  timestamp: string;
};

export type RequestStartedMessage = {
  type: "request_started";
  request_id: string;
  agent_id: number;
  timestamp: string;
};

export type UserMessage = {
  type: "user_message";
  message: string;
  timestamp: string;
  user_info: {
    id: number;
    username: string;
    email: string;
  };
};

export type ThinkingMessage = {
  type: "thinking";
  dots: string;
  timestamp: string;
};

export type ThinkingStoppedMessage = {
  type: "thinking_stopped";
  timestamp: string;
};

export type AssistantProcessingMessage = {
  type: "assistant_processing";
  status: "started" | "completed";
  message: string;
  run_id: string;
  function_count?: number;
  timestamp: string;
};

export type FunctionCallMessage = {
  type: "function_call";
  status: "started" | "completed";
  function_name: string;
  function_args?: Record<string, any>;
  progress?: string;
  execution_time?: number;
  result_summary?: string;
  timestamp: string;
};

export type AssistantStreamingMessage = {
  type: "assistant_streaming";
  status: "started";
  message: string;
  timestamp: string;
};

export type AssistantStreamingChunkMessage = {
  type: "assistant_streaming_chunk";
  chunk: string;
  accumulated_text: string;
  is_complete: boolean;
  timestamp: string;
};

export type AssistantMessage = {
  type: "assistant_message";
  message: string;
  timestamp: string;
  metadata?: {
    tokens_used?: number;
    model?: string;
    processing_time?: number;
    is_final?: boolean;
    streaming_complete?: boolean;
  };
};

export type ErrorMessage = {
  type: "error";
  message: string;
  timestamp: string;
};

export type PongMessage = {
  type: "pong";
  timestamp: string;
};

export type HistoryMessage = {
  type: "history";
  messages: ChatMessage[];
  is_history_end: boolean;
  page: number;
  page_size: number;
};

// ============================================
// OUTGOING MESSAGE TYPES (Client → Server)
// ============================================

export type OutgoingChatMessage = {
  type: "chat_message";
  message: string;
  agent_id: number;
  project_id?: number;
  temperature?: number;
  max_tokens?: number;
};

export type OutgoingPingMessage = {
  type: "ping";
};

export type OutgoingResetThreadMessage = {
  type: "reset_thread";
  agent_id: number;
};

export type OutgoingHistoryMessage = {
  type: "history";
  page?: number;
  page_size?: number;
};

// ============================================
// UI DATA TYPES
// ============================================

export type ChatMessage = {
  message_id: string;
  type: "user_message" | "assistant_message" | "assistant_streaming_chunk";
  chunk?: string;
  content: string;
  timestamp: string;
  metadata?: {
    is_streaming?: boolean;
    is_final?: boolean;
    streaming_complete?: boolean;
    is_historical?: boolean;
    tokens_used?: number;
    model?: string;
    processing_time?: number;
  };
  user_info?: {
    id: number;
    username: string;
    email: string;
  };
};

export type ProcessingEvent = {
  id: string;
  type:
    | "thinking"
    | "assistant_processing"
    | "request_started"
    | "function_call"
    | "thinking_stopped"
    | "assistant_status"
    | "assistant_streaming_chunk";
  status?:
    | "started"
    | "completed"
    | "streaming"
    | "executing_functions"
    | "error";
  message: string;
  function_name?:
    | "get_project_overview"
    | "get_tasks"
    | "get_requests"
    | "get_task_by_id"
    | "get_request_by_id"
    | "search_tasks_and_requests"
    | "get_user_tasks"
    | "create_request"
    | "create_task"
    | "check_user_credits"
    | "create_request_with_tasks"
    // User & project management functions
    | "get_session_context"
    | "check_user_has_project"
    | "create_project"
    | "get_onboarding_status"
    | "update_project_stack"
    | "check_website_stack"
    | "store_source_code_access"
    | "check_github_repo_access"
    | "initiate_github_oauth"
    | "check_github_oauth_status"
    | "get_github_service_account_info"
    | "schedule_expert_meeting"
    | "provide_fallback_estimation";
  progress?: string;
  execution_time?: number;
  timestamp: string;
};

export type ConnectionStatus =
  | "connecting"
  | "connected"
  | "disconnected"
  | "error";

// ============================================
// HOOK RETURN TYPE
// ============================================

export type UseChatAiLogicReturn = {
  messages: ChatMessage[];
  processingEvents: ProcessingEvent[];
  sendMessage: (message: string) => boolean;
  isHistoryEnd: boolean;
  isThinking: boolean;
  isProcessing: boolean;
  isReady: boolean;
  isInitialLoad: boolean;
  connectionStatus: ConnectionStatus;
  isConnected: boolean;
  clearMessages: () => void;
  resetThread: () => void;
};
