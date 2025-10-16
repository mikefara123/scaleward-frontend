// ============================================
// WEBSOCKET CONFIGURATION
// ============================================

export const WS_CONFIG = {
  // Use environment variable or fallback to development server
  BASE_URL:
    process.env.NEXT_PUBLIC_SOCKET_BASEURL ||
    "wss://ezpz-be-dev.webcentriq.services/ws",
  WS_PATH: "/ai/chat",
} as const;

// ============================================
// AGENT CONFIGURATION
// ============================================

export const AI_AGENT_CONFIG = {
  // Default agent ID (can be overridden by env variable)
  AGENT_ID: Number(process.env.NEXT_PUBLIC_AI_ASSISTANT_AGENT_ID) || 6,
} as const;

// ============================================
// RECONNECTION CONFIGURATION
// ============================================

export const RECONNECTION_CONFIG = {
  MAX_ATTEMPTS: 5,
  BASE_DELAY: 1000, // 1 second
  MAX_DELAY: 30000, // 30 seconds
  BACKOFF_MULTIPLIER: 2,
} as const;

// ============================================
// WEBSOCKET CLOSE CODES
// ============================================

export const WS_CLOSE_CODES = {
  NORMAL_CLOSURE: 1000,
  GOING_AWAY: 1001,
  PROTOCOL_ERROR: 1002,
  ABNORMAL_CLOSURE: 1006,
  BAD_REQUEST: 4000,
  UNAUTHORIZED: 4001,
  FORBIDDEN: 4003,
} as const;

// ============================================
// MESSAGE TYPES
// ============================================

export const MESSAGE_TYPES = {
  // Incoming
  CONNECTION_ESTABLISHED: "connection_established",
  REQUEST_STARTED: "request_started",
  USER_MESSAGE: "user_message_received",
  PROCESSING_STARTED: "processing_started",
  STREAM_CHUNK: "stream_chunk",
  STREAM_COMPLETE: "stream_complete",
  FUNCTION_CALL_STARTED: "function_call_started",
  FUNCTION_CALL_COMPLETED: "function_call_completed",
  ASSISTANT_MESSAGE: "assistant_message",
  ERROR: "error",
  PONG: "pong",
  HISTORY: "history",
  // Outgoing
  CHAT_MESSAGE: "chat_message",
  PING: "ping",
  RESET_THREAD: "reset_thread",
  REQUEST_HISTORY: "history",
  USER_SELECTION: "user_selection",
} as const;

// ============================================
// PERFORMANCE CONFIGURATION
// ============================================

export const PERFORMANCE_CONFIG = {
  MAX_MESSAGE_HISTORY: 100,
  CLEANUP_THRESHOLD: 50,
  PING_INTERVAL: 30000, // 30 seconds
  HISTORY_PAGE_SIZE: 50,
} as const;

// ============================================
// STRUCTURED DATA TYPES (Interactive Messages)
// ============================================

export const STRUCTURED_DATA_TYPES = {
  MULTIPLE_CHOICE: "multiple-choice-question",
  CONFIRMATION: "confirmation",
  TASK_LIST: "task-list",
} as const;

// ============================================
// SELECTION ACTION TYPE
// ============================================

export const SELECTION_ACTION_TYPE = "user_selection" as const;

// ============================================
// ERROR MESSAGES
// ============================================

export const ERROR_MESSAGES = {
  CONNECTION_FAILED:
    "Connection failed. Please check your internet and try again.",
  AUTHENTICATION_FAILED: "Authentication failed. Please log in again.",
  ACCESS_DENIED: "Access denied. Insufficient permissions.",
  INVALID_REQUEST: "Invalid request. Please refresh the page.",
  MESSAGE_SEND_FAILED: "Failed to send message. Please try again.",
  CONNECTION_NOT_READY: "Connection not ready. Please wait...",
} as const;
