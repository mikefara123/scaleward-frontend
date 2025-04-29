type ChatContainerProps = {
  children: React.ReactNode;
};

export const ChatContainer = ({ children }: ChatContainerProps) => {
  return (
    <div className="flex h-full w-full flex-col bg-background shadow-sm rounded-xl">
      {children}
    </div>
  );
};
