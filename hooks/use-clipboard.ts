import { useState } from "react";
type CopiedValue = string | null;
type CopyFn = (text: string) => Promise<boolean>;

const useClipboard = (): [CopiedValue, CopyFn] => {
  const [copiedText, setCopiedText] = useState<CopiedValue>(null);

  const copy: CopyFn = async (text) => {
    if (!navigator?.clipboard) {
      console.error("Clipboard not supported");
      return false;
    }
    try {
      await navigator.clipboard.writeText(text);
      setCopiedText(text);
      return true;
    } catch (error) {
      console.error("Failed to copy text: ", error);
      setCopiedText(null);
      return false;
    }
  };

  return [copiedText, copy];
};

export default useClipboard;
