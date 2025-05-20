import queryKeys from "@/app/_services/query-keys";
import { COOKIE_TOKEN_NAME } from "@/app/auth";
import { CookieStore } from "@lib/cookie-store";
import { isEmpty } from "@lib/helpers";
import { useGetProfile } from "@profile/_hooks";
import { useSetOnboardingMetaData } from "@store/useOnboardingStore";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import useWebSocket from "react-use-websocket";
import { Message } from "../types";
export const useOnboardingLogic = () => {
  const queryClient = useQueryClient();
  const { data: profileData } = useGetProfile();
  const setOnboardingMetaData = useSetOnboardingMetaData();

  const [messages, setMessages] = useState<Message[]>([]);
  const [isThinking, setIsThinking] = useState(false);
  const [isHistoryEnd, setIsHistoryEnd] = useState(false);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [wsUrl, setWsUrl] = useState<string | null>(null);

  const pageSize = 50;

  const token = CookieStore.get(COOKIE_TOKEN_NAME);

  useEffect(() => {
    if (profileData?.result?.uuid && token) {
      const BASE_URL = process.env.NEXT_PUBLIC_SOCKET_BASEURL;
      setWsUrl(
        `${BASE_URL}/onboarding/${profileData?.result?.uuid}/?bearer=${token}`
      );
    }
  }, [profileData, token]);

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
    shouldReconnect: (closeEvent) => true, // Auto-reconnect on disconnection
  });

  const handleSetMessages = (data: Message[], isHistoryMessage = false) => {
    setMessages((prevMessages) => {
      const newMessages = [...prevMessages, ...data];
      return newMessages
        .filter(
          (value, index, self) =>
            index === self.findIndex((t) => t.timestamp === value.timestamp)
        )
        .sort(
          (a, b) =>
            new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
        );
    });
  };

  const storeOnboardingMetaData = (metadata: any) => {
    if (!isEmpty(metadata)) {
      queryClient.refetchQueries({
        queryKey: [queryKeys.onboarding.status],
      });
      setOnboardingMetaData(metadata);
    }
  };

  useEffect(() => {
    if (lastMessage !== null) {
      const data = JSON.parse(lastMessage.data);
      setIsThinking(data.type === "thinking" && data.message);
      if (data.type === "history") {
        if (data.is_history_end) setIsHistoryEnd(true);

        handleSetMessages(data.messages, true);

        // If this is the first history message, mark initial load as complete
        setIsInitialLoad(false);
      } else if (data.type === "chat_message") {
        if (data?.user_info?.id === "ai") {
          storeOnboardingMetaData(data?.metadata);
        }
        handleSetMessages([data]);
      }
    }
  }, [lastMessage]);

  const sendMessage = (message: string) => {
    if (message.trim() !== "") {
      const messageData = {
        message,
        type: "chat_message",
      };
      sendWsMessage(JSON.stringify(messageData));
    }
  };

  const isReady = readyState === 1;
  return {
    messages,
    sendMessage,
    isHistoryEnd,
    isThinking,
    isReady,
    isInitialLoad,
  };
};
