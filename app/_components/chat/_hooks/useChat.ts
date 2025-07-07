import { COOKIE_TOKEN_NAME } from "@constants/auth";
import { CookieStore } from "@lib/cookie-store";
import { useGetProfile } from "@profile/_hooks";
import { useCallback, useEffect, useRef, useState } from "react";
import useWebSocket from "react-use-websocket";
import { Message, RoomTask } from "../types";

type Props = {
  roomId: string;
  entity: string;
  clearSelectedTasks: () => void;
  entityTitle?: string;
  selectedTasks: RoomTask[];
};
export const useChat = ({
  roomId,
  entity,
  clearSelectedTasks,
  entityTitle,
  selectedTasks,
}: Props) => {
  const { data: userProfileData } = useGetProfile();
  const [messages, setMessages] = useState<Message[]>([]);
  const [mediaMessages, setMediaMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [view, setView] = useState<"chat" | "media">("chat");
  const [replyTo, setReplyTo] = useState<Message | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [isReadingHistory, setIsReadingHistory] = useState(false);
  const [isHistoryEnd, setIsHistoryEnd] = useState(false);
  const [page, setPage] = useState(1);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const pageSize = 10;

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const token = CookieStore.get(COOKIE_TOKEN_NAME);

  const BASE_URL = process.env.NEXT_PUBLIC_SOCKET_BASEURL;
  const wsUrl = `${BASE_URL}/chat/${roomId}/?bearer=${token}`;

  const {
    sendMessage: sendWsMessage,
    lastMessage,
    readyState,
  } = useWebSocket(wsUrl, {
    onOpen: () => {
      // Request initial history messages when WebSocket opens
      sendWsMessage(
        JSON.stringify({
          type: "history",
          page: 1,
          page_size: pageSize,
        })
      );
    },
    onClose: () => {
      console.log("WebSocket connection closed.");
    },
    shouldReconnect: () => true, // Auto-reconnect on disconnection
  });

  useEffect(() => {
    // reset all states when roomId changes
    setMessages([]);
    setMediaMessages([]);
    setInputMessage("");
    setReplyTo(null);
    setFile(null);
    setLoading(false);
    setIsReadingHistory(false);
    setIsHistoryEnd(false);
    setPage(1);
    setIsInitialLoad(true);
  }, [roomId]);

  const handleSetMessages = useCallback(
    (newMessages: Message[]) => {
      setMessages((prevMessages) => {
        const messageMap = new Map(
          prevMessages.map((msg) => [msg.timestamp, msg])
        );

        newMessages.forEach((msg) => {
          if (!messageMap.has(msg.timestamp)) {
            messageMap.set(msg.timestamp, msg);
          }
        });

        const updatedMessages = Array.from(messageMap.values());

        updatedMessages.sort(
          (a, b) =>
            new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
        );

        return updatedMessages;
      });

      if (
        view === "media" &&
        newMessages.some((message) => message.file_content)
      ) {
        setMediaMessages((prevMessages) => {
          const mediaMap = new Map(
            prevMessages.map((msg) => [msg.timestamp, msg])
          );
          newMessages.forEach((msg) => {
            if (msg.file_content && !mediaMap.has(msg.timestamp)) {
              mediaMap.set(msg.timestamp, msg);
            }
          });
          return Array.from(mediaMap.values());
        });
      }
    },
    [view]
  );

  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };
  useEffect(() => {
    if (lastMessage !== null) {
      const data = JSON.parse(lastMessage.data);

      if (data.type === "history") {
        if (data.is_history_end) setIsHistoryEnd(true);

        handleSetMessages(data.messages);
        setLoading(false);

        // If this is the first history message, mark initial load as complete
        if (page === 1) {
          setIsInitialLoad(false);
        }
      } else if (data.type === "chat_message" || data.type === "file_message") {
        handleSetMessages([data]);
      } else if (data?.medias?.length > 0) {
        setMediaMessages(data?.medias);
      }
    }
  }, [lastMessage, handleSetMessages, page]);

  useEffect(() => {
    // Don't auto-scroll to bottom if we're loading more history or during initial load
    if (isReadingHistory || isInitialLoad) return;

    // Only auto-scroll to the latest message when a new message arrives (not on initial load)
    if (
      messagesEndRef.current &&
      messages.length > 0 &&
      view === "chat" &&
      page === 1
    ) {
      setTimeout(() => {
        scrollToBottom();
      }, 100);
    }
  }, [messages, isReadingHistory, isInitialLoad, view, page]);

  const getAllMedia = useCallback(() => {
    sendWsMessage(JSON.stringify({ type: "all_media" }));
  }, [sendWsMessage]);

  useEffect(() => {
    if (view === "media") {
      getAllMedia();
    }
  }, [view, getAllMedia]);

  const sendMessage = useCallback(() => {
    if (inputMessage.trim() !== "" || file || selectedTasks.length > 0) {
      setReplyTo(null);
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          const base64File = reader.result?.toString().split(",")[1];
          const messageData = {
            message: inputMessage,
            reply_to: replyTo ? replyTo.id : null,
            file: base64File,
            filename: file.name,
            entity: entity,
            metadata: {
              entityTitle,
              filename: file.name,
              user_uuid: userProfileData?.result?.uuid,
              tasks: selectedTasks,
            },
            file_type: file.type,
            file_extension: file.name.split(".").pop(),
          };
          sendWsMessage(JSON.stringify(messageData));
          setInputMessage("");
          clearSelectedTasks();
          setFile(null);
        };
        reader.readAsDataURL(file);
      } else {
        const messageData = {
          reply_to: replyTo ? replyTo.id : null,
          message: inputMessage,
          entity: entity,
          metadata: {
            entityTitle,
            user_uuid: userProfileData?.result?.uuid,
            tasks: selectedTasks,
          },
          file: null,
        };
        sendWsMessage(JSON.stringify(messageData));
        setInputMessage("");
        clearSelectedTasks();
        scrollToBottom();
      }
    }
  }, [
    inputMessage,
    file,
    selectedTasks,
    replyTo,
    entity,
    entityTitle,
    userProfileData?.result?.uuid,
    sendWsMessage,
    clearSelectedTasks,
  ]);

  const loadMoreMessages = useCallback(() => {
    if (!loading && !isHistoryEnd) {
      setLoading(true);
      setIsReadingHistory(true);
      const nextPage = page + 1;
      sendWsMessage(
        JSON.stringify({
          type: "history",
          page: nextPage,
          page_size: pageSize,
        })
      );
      setPage(nextPage);
    }
  }, [loading, isHistoryEnd, page, sendWsMessage]);

  const onAttachmentClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    event.preventDefault();
    const selectedFile = event.target.files?.[0] || null;
    setFile(selectedFile);
  };

  const onInputMessageChange = (value: string) => {
    setInputMessage(value);
  };

  const isSendButtonDisabled =
    readyState !== 1 ||
    !(!!inputMessage || file?.name || selectedTasks?.length > 0);

  return {
    messages,
    inputMessage,
    setInputMessage: onInputMessageChange,
    file,
    setFile,
    sendMessage,
    loadMoreMessages,
    isHistoryEnd,
    loading,
    readyState,
    setReplyTo,
    replyTo,
    isSendButtonDisabled,
    onAttachmentClick,
    fileInputRef,
    messagesEndRef,
    handleFileChange,
    userProfileData,
    view,
    setView,
    mediaMessages,
    isInitialLoad,
  };
};
