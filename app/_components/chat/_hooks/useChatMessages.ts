import { useEffect, useState } from "react";
import { GroupMessage, Message, PaginatedMessages } from "../types";

export const useChatMessages = (messages: Message[]) => {
  const [paginatedMessages, setPaginatedMessages] = useState<
    PaginatedMessages[]
  >([]);

  const paginateMessages = (groupedMessages: GroupMessage[]) => {
    const paginated: PaginatedMessages[] = [];
    groupedMessages.forEach((groupedMessage) => {
      const lastPage = paginated[paginated.length - 1];

      if (lastPage && lastPage.page === groupedMessage.page) {
        lastPage.messages.push(groupedMessage);
      } else {
        paginated.push({
          page: groupedMessage.page || 1,
          messages: [groupedMessage],
        });
      }
    });
    setPaginatedMessages(paginated);
  };

  const groupMessagesByUser = (messages: Message[]): GroupMessage[] => {
    const grouped: GroupMessage[] = [];
    messages.forEach((message) => {
      const lastGroup = grouped[grouped.length - 1];

      if (
        lastGroup &&
        lastGroup.userId === message.user_info?.uuid &&
        lastGroup.page === message.page
      ) {
        lastGroup.messages.push(message);
      } else {
        grouped.push({
          userId: message.user_info?.uuid || "",
          fullName: message.user_info?.full_name || "",
          userEmail: message.user_info?.email || "",
          page: message.page || 1,
          avatarUrl:
            message.user_info?.avatar_url || "/images/avatar/avatar.webp",
          messages: [message],
        });
      }
    });

    return grouped;
  };

  const linkifyMessage = (input: string): string => {
    const urlRegex = new RegExp(
      `\\b((https?:\/\/|www\.)[\\w\\-+&@#/%=~_|!:,.;]+\\.[\\w\\-]{2,}(\\/[\w\\-+&@#/%=~_|]*)?|[\\w\\-]+\\.[\\w\\-]{2,}\\b(\\/[\w\\-+&@#/%=~_|]*)?)`,
      "gi"
    );

    return input.replace(urlRegex, (url) => {
      let href = url;
      if (
        !url.startsWith("http://") &&
        !url.startsWith("https://") &&
        !url.startsWith("www.")
      ) {
        href = `https://${url}`;
      } else if (url.startsWith("www.")) {
        href = `https://${url}`;
      }

      return `<a href="${href}" target="_blank" rel="noopener noreferrer">${url}</a>`;
    });
  };

  useEffect(() => {
    if (messages.length > 0) {
      const groupedMessages = groupMessagesByUser(messages);
      paginateMessages(groupedMessages);
    }
  }, [messages]);

  return { paginatedMessages, linkifyMessage };
};
