"use client";

import {
  Button,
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
import React from "react";
import { useChat } from "../_hooks/useChat";
import { useChatTasks } from "../_hooks/useChatTasks";
import ChatActions from "./chat-actions";
import ChatFilePreview from "./chat-file-preview";
import ChatMedia from "./chat-media";
import ChatMessages from "./chat-messages";
import ChatReply from "./chat-reply";
type Props = {
  roomId: string;
  entity: "project" | "task";
  entityTitle?: string;
};

const ChatRoom = ({ roomId, entity, entityTitle }: Props) => {
  const { chatTasks, onSelectTask, selectedTasks, clearSelectedTasks } =
    useChatTasks(roomId, entity);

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
  } = useChat({
    roomId,
    entity,
    clearSelectedTasks,
    entityTitle,
    selectedTasks,
  });
  return (
    <>
      <SidebarContent>
        <div className="h-full">
          {readyState !== 1 ? (
            <div className="flex items-center h-full justify-center">
              <Loader variant="dots" />
            </div>
          ) : (
            <Tabs
              defaultValue="chat"
              className="w-full"
              onValueChange={(view) => {
                setView(view as "chat" | "media");
              }}
            >
              <TabsList className="flex gap-2.5 w-full rounded-none items-center justify-center h-auto sticky top-0 z-10">
                <TabsTrigger value="chat" data-testid="chat-tab">
                  Chat
                </TabsTrigger>
                <TabsTrigger value="media" data-testid="media-tab">
                  Media
                </TabsTrigger>
              </TabsList>
              <TabsContent value="chat">
                <div className="flex flex-col gap-2.5 p-2">
                  {messages.length > 0 && (
                    <Button
                      onClick={loadMoreMessages}
                      disabled={loading || isHistoryEnd}
                      variant="link"
                      className="w-auto"
                    >
                      {isHistoryEnd ? "No more messages" : "Load more messages"}
                    </Button>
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
                    onSelectTask={onSelectTask}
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
