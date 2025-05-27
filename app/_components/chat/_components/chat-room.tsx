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
import React, { useEffect, useRef, useState } from "react";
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

  // Flag to track if we can start loading more messages
  const [canLoadMore, setCanLoadMore] = useState(false);

  // Reference to track if this is first render
  const didInitialRender = useRef(false);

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

  // Enable load more only after initial messages are loaded
  useEffect(() => {
    // Skip during first render
    if (!didInitialRender.current) {
      didInitialRender.current = true;
      return;
    }

    // Once initial load is complete and we have messages, enable load more functionality
    if (!isInitialLoad && messages.length > 0 && !canLoadMore) {
      // Add a small delay to ensure we don't trigger loadMoreMessages immediately
      const timer = setTimeout(() => {
        setCanLoadMore(true);
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [isInitialLoad, messages.length, canLoadMore]);

  // Set up manual scroll handler instead of using IntersectionObserver
  useEffect(() => {
    if (!chatContainerRef.current || !canLoadMore) return;

    // Use a debounce flag to prevent multiple consecutive calls
    let isDebouncing = false;

    // Track the previous scroll position to detect scroll direction
    let prevScrollTop = chatContainerRef.current.scrollTop || 0;

    const handleScroll = (e: Event) => {
      const container = e.target as HTMLDivElement;
      if (!container) return;

      // Determine scroll direction (true if scrolling up)
      const isScrollingUp = container.scrollTop < prevScrollTop;

      // Update previous scroll position for next event
      prevScrollTop = container.scrollTop;

      // Prevent multiple calls by checking debounce flag and loading state
      if (isDebouncing || loading || isHistoryEnd) return;

      // Only trigger when:
      // 1. User is scrolling UP (not down)
      // 2. User is near the top of the container
      if (isScrollingUp && container.scrollTop < 50) {
        // Set debounce flag to prevent multiple calls
        isDebouncing = true;

        // Call loadMoreMessages
        loadMoreMessages();

        // Reset debounce flag after delay
        setTimeout(() => {
          isDebouncing = false;
        }, 1000);
      }
    };

    // Get the container and add the event listener
    const container = chatContainerRef.current;

    // Directly applying the style to ensure overflow works properly
    container.style.overflowY = "auto";
    container.style.height = "calc(100vh - 200px)"; // Ensure the container has a height

    // Use capture phase to ensure event is caught
    container.addEventListener("scroll", handleScroll, true);

    return () => {
      if (container) {
        container.removeEventListener("scroll", handleScroll, true);
      }
    };
  }, [canLoadMore, loading, isHistoryEnd, loadMoreMessages]);

  // Set initial scroll position
  useEffect(() => {
    if (!isInitialLoad && messages.length > 0 && chatContainerRef.current) {
      // After initial messages are loaded, scroll to show recent messages
      const scrollPosition = chatContainerRef.current.scrollHeight * 0.7;
      chatContainerRef.current.scrollTop = scrollPosition;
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
                      {isHistoryEnd && messages.length > 0 && (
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
