import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Button,
  Typography,
} from "@components/ui";
import { cn } from "@lib/utils";
import { format } from "date-fns";
import { Reply } from "lucide-react";
import { Fragment } from "react";
import { useChatMessages } from "../_hooks/useChatMessages";
import { ChatMessageProps } from "../types";
import ChatFileMessage from "./chat-file-message";
import ChatTaskMessage from "./chat-tasks-message";

const ChatMessages = ({
  messages,
  userId,
  onMessageClick,
}: ChatMessageProps) => {
  const { paginatedMessages, linkifyMessage } = useChatMessages(messages || "");
  if (messages?.length === 0) return <></>;

  return (
    <>
      {paginatedMessages.map((paginated) => (
        <Fragment key={paginated.page}>
          <div id={`page-${paginated.page}`} />
          {paginated.messages.map((group, groupIndex) => {
            const isSameUser = userId === group.userId;
            return (
              <Fragment key={groupIndex}>
                <div
                  className={cn(
                    "flex flex-col items-end gap-1.5",
                    !isSameUser && "flex-row-reverse justify-end"
                  )}
                >
                  <div
                    className={cn(
                      "flex flex-col gap-0.5 max-w-[80%] items-end",
                      !isSameUser && "items-start"
                    )}
                  >
                    {group.messages.map((message, msgIndex) => (
                      <div
                        key={message.id}
                        className={cn(
                          "flex relative w-fit flex-col rounded-t-[12px] rounded-br-[12px] rounded-bl-[12px] py-2 px-3 bg-gray-100 dark:bg-sidebar hover:shadow-sm",
                          userId === message.user_info?.uuid &&
                            "bg-primary dark:bg-primary text-white dark:text-white"
                        )}
                        onMouseEnter={(e) => {
                          const replyButton =
                            e.currentTarget.querySelector("#reply-button");
                          if (replyButton)
                            replyButton.classList.remove("hidden");
                        }}
                        onMouseLeave={(e) => {
                          const replyButton =
                            e.currentTarget.querySelector("#reply-button");
                          if (replyButton) replyButton.classList.add("hidden");
                        }}
                      >
                        {message.reply_to && (
                          <div
                            className={cn(
                              "rounded-lg bg-white/10 flex flex-col gap-1 p-1",
                              !isSameUser && "bg-white text-primary"
                            )}
                          >
                            <div className="message-replyto-content">
                              {message.reply_to_file_url && (
                                <>
                                  {message.reply_to_file_type.startsWith(
                                    "image"
                                  ) && (
                                    <img
                                      src={message.reply_to_file_url}
                                      alt={message.reply_to_filename}
                                      className="w-full h-10 object-cover rounded-md"
                                    />
                                  )}
                                </>
                              )}
                              <Typography variant="body_s_regular">
                                {message.reply_to_message_content}
                              </Typography>
                            </div>
                            <Reply size={14} />
                          </div>
                        )}
                        <div
                          id="reply-button"
                          className="absolute bg-gray-400 rounded-md top-[-10px] right-0 hidden"
                          onClick={() => onMessageClick(message)}
                        >
                          <Button variant="link" className="size-6">
                            <Reply />
                          </Button>
                        </div>
                        {/* show name for first message */}
                        {msgIndex === 0 && (
                          <Typography variant="body_m_bold">
                            {group.fullName || group.userEmail}
                          </Typography>
                        )}
                        <div
                          dangerouslySetInnerHTML={{
                            __html: linkifyMessage(message.message),
                          }}
                        />
                        <ChatFileMessage message={message} />
                        <ChatTaskMessage
                          message={message}
                          isSameUser={isSameUser}
                        />
                        <Typography
                          variant="body_s_regular"
                          className={cn(
                            "text-muted-foreground text-left mt-2",
                            isSameUser && "text-right text-white"
                          )}
                        >
                          {format(
                            new Date(message.timestamp),
                            "dd MMM yy hh:mm a"
                          )}
                        </Typography>
                      </div>
                    ))}
                  </div>
                  {!isSameUser && (
                    <Avatar>
                      <AvatarImage src={group.avatarUrl} alt={group.fullName} />
                      <AvatarFallback>
                        {group.fullName?.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                  )}
                </div>
              </Fragment>
            );
          })}
        </Fragment>
      ))}
    </>
  );
};

export default ChatMessages;
