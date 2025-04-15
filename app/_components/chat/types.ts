type UserInfo = {
  avatar_url: string;
  email: string;
  full_name: string;
  id: number;
  uuid: string;
};

export type Message = {
  id: string;
  entity: string;
  file_content: string;
  file_extension: string;
  file_id: string;
  file_type:
    | "image/png"
    | "image/jpeg"
    | "application/pdf"
    | "application/msword"
    | "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    | "application/zip";
  message: string;
  metadata: {
    entityTitle: string;
    tasks: ChatTaskProps[];
  };
  reply_to: string;
  reply_to_file_content: string;
  reply_to_file_id: string;
  reply_to_file_type: string;
  reply_to_file_extension: string;
  reply_to_message_content: string;
  reply_to_user_info: string;
  room_id: string;
  timestamp: string;
  type: string;
  user_info: UserInfo;
  page: number;
};

export type ChatMessageProps = {
  messages: Message[];
  userId?: string;
  onMessageClick: (message: Message) => void;
};

export type GroupMessage = {
  userId: string;
  userEmail: string;
  fullName: string;
  avatarUrl: string;
  page: number;
  messages: Message[];
};

export type PaginatedMessages = {
  page: number;
  messages: GroupMessage[];
};

export type ChatTaskProps = {
  title: string;
  uuid: string;
  task_status: string;
  [key: string]: any;
};

export type ChatMediaProps = {
  messages: Message[];
};
