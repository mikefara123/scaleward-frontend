/**
 * Feature Flow Canvas - Displays features and business flows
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
import { Lightbulb, Workflow } from "lucide-react";
import type { FeatureMap } from "../_types";

type FeatureFlowCanvasProps = {
  featureMap: FeatureMap;
};

export function FeatureFlowCanvas({ featureMap }: FeatureFlowCanvasProps) {
  return (
    <div className="space-y-4">
      {/* Features Grid */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5" />
            <CardTitle>Identified Features</CardTitle>
          </div>
          <CardDescription>
            Main features detected in your application
          </CardDescription>
        </CardHeader>
        <CardContent>
          {featureMap.features && featureMap.features.length > 0 ? (
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {featureMap.features.map((feature, index) => (
                <div
                  key={index}
                  className="p-4 border rounded-lg hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-semibold">{feature.name}</h4>
                      {feature.description && (
                        <p className="text-sm text-muted-foreground mt-1">
                          {feature.description}
                        </p>
                      )}
                    </div>
                    {feature.confidence && (
                      <Badge variant="outline" className="ml-2">
                        {Math.round(feature.confidence * 100)}%
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <p>No features detected yet.</p>
              <p className="text-sm mt-1">
                Run an analysis to identify application features.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Business Flows */}
      {featureMap.business_flows && featureMap.business_flows.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Workflow className="h-5 w-5" />
              <CardTitle>Business Flows</CardTitle>
            </div>
            <CardDescription>
              Key workflows in your application
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {featureMap.business_flows.map((flow, index) => (
              <div key={index} className="border rounded-lg p-4">
                <h4 className="font-semibold mb-3">{flow.name}</h4>
                {flow.steps && flow.steps.length > 0 && (
                  <div className="space-y-2">
                    {flow.steps.map((step, stepIndex) => (
                      <div key={stepIndex} className="flex items-center gap-3">
                        <div className="flex items-center justify-center h-6 w-6 rounded-full bg-primary/10 text-primary text-xs font-medium">
                          {stepIndex + 1}
                        </div>
                        <div className="flex-1 text-sm">{step}</div>
                      </div>
                    ))}
                  </div>
                )}
                {(!flow.steps || flow.steps.length === 0) && (
                  <p className="text-sm text-muted-foreground">
                    Flow details will be populated after analysis
                  </p>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}

