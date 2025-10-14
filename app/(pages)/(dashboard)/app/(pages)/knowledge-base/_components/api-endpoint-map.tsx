/**
 * API Endpoint Map - Visual tree of API endpoints
 */

"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@components/ui/card";
import { Badge } from "@components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@components/ui/collapsible";
import { ChevronRight, ChevronDown } from "lucide-react";
import { useState } from "react";
import type { ApiDocumentation, ApiEndpoint } from "../_types";

type ApiEndpointMapProps = {
  apiDocs: ApiDocumentation;
};

const getMethodColor = (method: string) => {
  const colors: Record<string, string> = {
    GET: "bg-blue-500 text-white",
    POST: "bg-green-500 text-white",
    PUT: "bg-yellow-600 text-white",
    PATCH: "bg-orange-500 text-white",
    DELETE: "bg-red-500 text-white",
  };
  return colors[method.toUpperCase()] || "bg-gray-500 text-white";
};

export function ApiEndpointMap({ apiDocs }: ApiEndpointMapProps) {
  const [openEndpoints, setOpenEndpoints] = useState<Set<number>>(new Set());

  const toggleEndpoint = (index: number) => {
    const newOpen = new Set(openEndpoints);
    if (newOpen.has(index)) {
      newOpen.delete(index);
    } else {
      newOpen.add(index);
    }
    setOpenEndpoints(newOpen);
  };

  // Check if endpoints exist
  if (!apiDocs || !apiDocs.endpoints || apiDocs.endpoints.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>API Endpoints</CardTitle>
          <CardDescription>
            No API endpoints found in the analysis
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  // Group endpoints by base path
  const groupedEndpoints = apiDocs.endpoints.reduce(
    (acc, endpoint) => {
      const basePath = endpoint.path.split("/")[1] || "root";
      if (!acc[basePath]) {
        acc[basePath] = [];
      }
      acc[basePath].push(endpoint);
      return acc;
    },
    {} as Record<string, ApiEndpoint[]>
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>API Endpoints</CardTitle>
        <CardDescription>
          Interactive explorer for API structure
        </CardDescription>
      </CardHeader>
      <CardContent>
        {/* API Patterns */}
        {apiDocs.api_patterns && apiDocs.api_patterns.length > 0 && (
          <div className="mb-6">
            <h4 className="text-sm font-semibold mb-2">API Patterns</h4>
            <div className="flex flex-wrap gap-2">
              {apiDocs.api_patterns.map((pattern, i) => (
                <Badge key={i} variant="secondary">
                  {pattern}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Endpoint List */}
        <div className="space-y-2">
          {Object.entries(groupedEndpoints).map(([basePath, endpoints], groupIndex) => (
            <div key={groupIndex} className="border rounded-lg overflow-hidden">
              <div className="bg-muted/50 px-3 py-2 font-medium text-sm">
                /{basePath}
              </div>
              <div className="divide-y">
                {endpoints.map((endpoint, endpointIndex) => {
                  const globalIndex = groupIndex * 1000 + endpointIndex;
                  const isOpen = openEndpoints.has(globalIndex);

                  return (
                    <Collapsible
                      key={endpointIndex}
                      open={isOpen}
                      onOpenChange={() => toggleEndpoint(globalIndex)}
                    >
                      <CollapsibleTrigger className="w-full">
                        <div className="flex items-center justify-between px-3 py-2 hover:bg-muted/30 transition-colors">
                          <div className="flex items-center gap-2">
                            {isOpen ? (
                              <ChevronDown className="h-4 w-4 text-muted-foreground" />
                            ) : (
                              <ChevronRight className="h-4 w-4 text-muted-foreground" />
                            )}
                            <Badge className={getMethodColor(endpoint.method)}>
                              {endpoint.method}
                            </Badge>
                            <code className="text-sm font-mono">{endpoint.path}</code>
                          </div>
                        </div>
                      </CollapsibleTrigger>
                      <CollapsibleContent>
                        <div className="px-3 py-3 bg-muted/20 space-y-2 text-sm">
                          {endpoint.description && (
                            <div>
                              <span className="font-medium">Description:</span>
                              <p className="text-muted-foreground mt-1">
                                {endpoint.description}
                              </p>
                            </div>
                          )}
                          {endpoint.params && Object.keys(endpoint.params).length > 0 && (
                            <div>
                              <span className="font-medium">Parameters:</span>
                              <pre className="mt-1 p-2 bg-background rounded text-xs overflow-x-auto">
                                {JSON.stringify(endpoint.params, null, 2)}
                              </pre>
                            </div>
                          )}
                        </div>
                      </CollapsibleContent>
                    </Collapsible>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* No Endpoints Message */}
        {apiDocs.endpoints.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <p>No API endpoints detected yet.</p>
            <p className="text-sm mt-1">
              Run an analysis to discover your API structure.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

