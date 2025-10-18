/**
 * Visual Search Panel - Semantic search across codebase
 */

"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@components/ui/card";
import { Input } from "@components/ui/input";
import { Button } from "@components/ui/button";
import { Badge } from "@components/ui/badge";
import { Search, Loader2 } from "lucide-react";
import { CodeSnippetPreview } from "./code-snippet-preview";
import type { SemanticSearchResult } from "../_types";

type VisualSearchPanelProps = {
  knowledgeBaseId: number;
  onSearch: (query: string) => Promise<{ results: SemanticSearchResult[] }>;
};

export function VisualSearchPanel({ knowledgeBaseId, onSearch }: VisualSearchPanelProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SemanticSearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) return;

    setIsSearching(true);
    setHasSearched(true);
    
    try {
      const response = await onSearch(query);
      setResults(response.results || []);
    } catch (error) {
      console.error("Search error:", error);
      setResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="space-y-4">
      {/* Search Input */}
      <Card>
        <CardHeader>
          <CardTitle>Semantic Code Search</CardTitle>
          <CardDescription>
            Ask natural language questions about your codebase
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <Input
              placeholder="e.g., Where is user authentication handled?"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              className="flex-1"
            />
            <Button onClick={handleSearch} disabled={isSearching || !query.trim()}>
              {isSearching ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Search className="h-4 w-4" />
              )}
            </Button>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="text-xs text-muted-foreground">Try:</span>
            {[
              "authentication logic",
              "API endpoints",
              "database models",
              "error handling",
            ].map((example) => (
              <Badge
                key={example}
                variant="outline"
                className="cursor-pointer hover:bg-muted"
                onClick={() => setQuery(example)}
              >
                {example}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Search Results */}
      {hasSearched && (
        <div className="space-y-3">
          {results.length > 0 ? (
            <>
              <div className="text-sm text-muted-foreground">
                Found {results.length} relevant code {results.length === 1 ? "snippet" : "snippets"}
              </div>
              {results.map((result, index) => (
                <CodeSnippetPreview
                  key={index}
                  code={result.content}
                  language={result.metadata.language}
                  fileName={result.metadata.file_path}
                  startLine={result.metadata.start_line}
                  endLine={result.metadata.end_line}
                />
              ))}
            </>
          ) : (
            !isSearching && (
              <Card>
                <CardContent className="py-12">
                  <div className="text-center text-muted-foreground">
                    <Search className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No results found</p>
                    <p className="text-sm mt-1">
                      Try rephrasing your query or using different keywords
                    </p>
                  </div>
                </CardContent>
              </Card>
            )
          )}
        </div>
      )}
    </div>
  );
}

