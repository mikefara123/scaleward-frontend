/**
 * Code Snippet Preview with Syntax Highlighting
 */

"use client";

import { Light as SyntaxHighlighter } from "react-syntax-highlighter";
import { atomOneDark } from "react-syntax-highlighter/dist/esm/styles/hljs";
import { Card, CardContent, CardHeader, CardTitle } from "@components/ui/card";
import { Badge } from "@components/ui/badge";
import { Copy, Check } from "lucide-react";
import { useState } from "react";
import { Button } from "@components/ui/button";

type CodeSnippetPreviewProps = {
  code: string;
  language: string;
  fileName?: string;
  startLine?: number;
  endLine?: number;
};

export function CodeSnippetPreview({
  code,
  language,
  fileName,
  startLine,
  endLine,
}: CodeSnippetPreviewProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
        <div className="space-y-1">
          {fileName && <CardTitle className="text-sm">{fileName}</CardTitle>}
          {startLine && endLine && (
            <div className="text-xs text-muted-foreground">
              Lines {startLine}-{endLine}
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary">{language}</Badge>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={handleCopy}
          >
            {copied ? (
              <Check className="h-4 w-4 text-green-500" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="relative">
          <SyntaxHighlighter
            language={language.toLowerCase()}
            style={atomOneDark}
            showLineNumbers
            startingLineNumber={startLine || 1}
            customStyle={{
              margin: 0,
              borderRadius: 0,
              fontSize: "0.875rem",
            }}
            wrapLines
            lineProps={{
              style: { wordBreak: "break-all", whiteSpace: "pre-wrap" },
            }}
          >
            {code}
          </SyntaxHighlighter>
        </div>
      </CardContent>
    </Card>
  );
}

