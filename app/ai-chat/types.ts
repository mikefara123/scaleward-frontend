// ============================================
// WEBSOCKET MESSAGE TYPES (Server → Client)
// ============================================

export type WebSocketMessage =
  | ConnectionEstablishedMessage
  | RequestStartedMessage
  | UserMessage
  | ProcessingStartedMessage
  | StreamChunkMessage
  | StreamCompleteMessage
  | FunctionCallStartedMessage
  | FunctionCallCompletedMessage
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
  id: string;
  message: string;
  message_id: string;
  role: "user";
  timestamp: string;
  type: "user_message_received";
  user_info: {
    id: number;
    username: string;
    email: string;
  };
};

export type ProcessingStartedMessage = {
  type: "processing_started";
  message_id: string;
  timestamp: string;
};

export type FunctionCallStartedMessage = {
  type: "function_call_started";
  function_name: string;
  message_id: string;
  timestamp: string;
};

export type FunctionCallCompletedMessage = {
  type: "function_call_completed";
  function_name: string;
  message_id: string;
  result: {
    success: boolean;
    [key: string]: any;
  };
  timestamp: string;
};

export type StreamChunkMessage = {
  accumulated: string;
  content: string;
  id: string;
  message: string;
  message_id: string;
  role: "assistant";
  timestamp: string;
  type: "stream_chunk";
};

// ============================================
// STRUCTURED DATA TYPES (Interactive Messages)
// ============================================

export type InteractiveOption = {
  id: number;
  label: string;
  value: string;
  disabled?: boolean;
  disabledReason?: string;
};

export type MultipleChoiceQuestionData = {
  type: "multiple-choice-question";
  question: string;
  options: InteractiveOption[];
  variant: "single-choice" | "multiple-choice";
};

export type ConfirmationData = {
  type: "confirmation";
  question: string;
  options: InteractiveOption[];
  variant: "default" | "warning" | "error" | "success";
};

export type TaskListData = {
  type: "task-list";
  question: string;
  tasks: Array<{
    id: number;
    title: string;
    description?: string;
    credits: number;
    disabled?: boolean;
    disabledReason?: string;
  }>;
  variant: "single-select" | "multi-select";
};

export type StructuredData =
  | MultipleChoiceQuestionData
  | ConfirmationData
  | TaskListData;

export type UserSelection = {
  option_ids: number[];
  values: string[];
  timestamp: string;
};

export type StreamCompleteMessage = {
  type: "stream_complete";
  structured_data?: StructuredData;
};

export type AssistantMessage = {
  type: "assistant_message";
  message: string;
  timestamp: string;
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

export type OutgoingUserSelectionMessage = {
  type: "chat_message";
  message: string;
  agent_id: number;
};

// ============================================
// UI DATA TYPES
// ============================================

export type ChatMessage = {
  message_id: string;
  type: "user_message_received" | "stream_chunk" | "assistant";
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  user_info?: {
    id: number;
    username: string;
    email: string;
  };
  structured_data?: StructuredData;
  user_selection?: UserSelection;
};

export type ProcessingEvent = {
  id: string;
  type:
    | "processing_started"
    | "request_started"
    | "function_call_started"
    | "function_call_completed"
    | "stream_complete";
  status?:
    | "started"
    | "completed"
    | "success"
    | "failed"
    | "streaming"
    | "executing_functions"
    | "error";
  message: string;
  message_id?: string;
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
  result?: {
    success: boolean;
    [key: string]: any;
  };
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
  streamingMessageId: string | null;
};
