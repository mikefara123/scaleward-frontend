"use client";

import {
  Loader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@components/ui";
import React, { useEffect, useRef } from "react";
import { useChatRequests } from "../_hooks/use-chat-requests";
import { useChat } from "../_hooks/useChat";
import ChatActions from "./chat-actions";
import ChatFilePreview from "./chat-file-preview";
import ChatMedia from "./chat-media";
import ChatMessages from "./chat-messages";
import ChatReply from "./chat-reply";

type Props = {
  roomId: string;
  entity: "project" | "request";
  entityTitle?: string;
};

const ChatRoom = ({ roomId, entity, entityTitle }: Props) => {
  const { chatTasks, onSelect, selectedTasks, clearSelectedTasks } =
    useChatRequests(roomId, entity);

  const {
    messages,
    inputMessage,
    setInputMessage,
    file,
    setFile,
    sendMessage,
    loadMoreMessages,
    isHistoryEnd,
    loading,
    replyTo,
    setReplyTo,
    isSendButtonDisabled,
    fileInputRef,
    messagesEndRef,
    onAttachmentClick,
    handleFileChange,
    userProfileData,
    readyState,
    view,
    setView,
    mediaMessages,
    isInitialLoad,
  } = useChat({
    roomId,
    entity,
    clearSelectedTasks,
    entityTitle,
    selectedTasks,
  });

  const loaderRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const prevScrollHeightRef = useRef<number | null>(null);

  // Store previous scroll height before new messages are loaded
  useEffect(() => {
    if (loading && chatContainerRef.current) {
      prevScrollHeightRef.current = chatContainerRef.current.scrollHeight;
    }
  }, [loading]);

  // Adjust scroll position after new messages are loaded
  useEffect(() => {
    if (
      !loading &&
      prevScrollHeightRef.current !== null &&
      chatContainerRef.current
    ) {
      const newScrollHeight = chatContainerRef.current.scrollHeight;
      chatContainerRef.current.scrollTop =
        newScrollHeight - prevScrollHeightRef.current;
      prevScrollHeightRef.current = null;
    }
  }, [messages, loading]);

  // Set up IntersectionObserver to load more messages
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !loading && !isHistoryEnd) {
          loadMoreMessages();
        }
      },
      { root: chatContainerRef.current, threshold: 0.1 }
    );

    const loader = loaderRef.current;
    if (loader) {
      observer.observe(loader);
    }

    return () => {
      if (loader) {
        observer.unobserve(loader);
      }
    };
  }, [loading, isHistoryEnd, loadMoreMessages]);

  // Set initial scroll position to the bottom
  useEffect(() => {
    if (!isInitialLoad && messages.length > 0 && chatContainerRef.current) {
      // After initial messages are loaded, scroll to the bottom
      chatContainerRef.current.scrollTop =
        chatContainerRef.current.scrollHeight;
    }
  }, [isInitialLoad, messages.length]);

  return (
    <>
      <SidebarContent>
        <div className="h-full relative">
          {readyState !== 1 ? (
            <div className="flex items-center h-full justify-center">
              <Loader variant="dots" />
            </div>
          ) : (
            <Tabs
              defaultValue="chat"
              onValueChange={(view) => {
                setView(view as "chat" | "media");
              }}
            >
              <TabsList className="flex gap-2.5 w-full rounded-none items-center justify-center h-auto absolute top-0 z-10">
                <TabsTrigger value="chat" data-testid="chat-tab">
                  Chat
                </TabsTrigger>
                <TabsTrigger value="media" data-testid="media-tab">
                  Media
                </TabsTrigger>
              </TabsList>
              <TabsContent value="chat">
                <div
                  ref={chatContainerRef}
                  className="flex flex-col gap-2.5 p-2 h-full overflow-y-auto pt-12"
                >
                  {messages.length > 0 && (
                    <div ref={loaderRef} className="flex justify-center py-2">
                      {loading && <Loader size="sm" />}
                      {!loading && isHistoryEnd && messages.length > 0 && (
                        <span className="text-xs text-muted-foreground">
                          No more messages
                        </span>
                      )}
                    </div>
                  )}
                  <ChatMessages
                    messages={messages}
                    userId={userProfileData?.result?.uuid}
                    onMessageClick={setReplyTo}
                  />

                  <div ref={messagesEndRef} />
                </div>
              </TabsContent>
              <TabsContent value="media">
                <ChatMedia messages={mediaMessages} />
              </TabsContent>
            </Tabs>
          )}
        </div>
      </SidebarContent>
      {readyState === 1 && (
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              {view === "chat" && (
                <>
                  {replyTo?.id && (
                    <ChatReply
                      message={replyTo}
                      closeReply={() => setReplyTo(null)}
                    />
                  )}

                  {file && (
                    <ChatFilePreview
                      file={file}
                      onRemove={() => setFile(null)}
                    />
                  )}
                  <ChatActions
                    onAttachmentClick={onAttachmentClick}
                    tasks={chatTasks || []}
                    onSelectTask={onSelect}
                    selectedTasks={selectedTasks}
                    fileInputRef={
                      fileInputRef as React.RefObject<HTMLInputElement>
                    }
                    handleFileChange={handleFileChange}
                    inputMessage={inputMessage}
                    setInputMessage={setInputMessage}
                    sendMessage={sendMessage}
                    isSendButtonDisabled={isSendButtonDisabled}
                  />
                </>
              )}
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      )}
    </>
  );
};

export default ChatRoom;
