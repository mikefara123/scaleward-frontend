/**
 * Visual Overview Dashboard
 * Main dashboard with interactive metric cards and key insights
 */

import { FileCode, GitBranch, Layers, Zap, ShieldCheck, TrendingUp } from "lucide-react";
import { MetricCard } from "./metric-card";
import type { CodebaseAnalysis } from "../_types";

type VisualOverviewDashboardProps = {
  analysis: CodebaseAnalysis | null;
};

export function VisualOverviewDashboard({ analysis }: VisualOverviewDashboardProps) {
  if (!analysis) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Files Analyzed"
          value="0"
          description="Waiting for analysis"
          icon={FileCode}
        />
        <MetricCard
          title="Components Found"
          value="0"
          description="Waiting for analysis"
          icon={Layers}
        />
        <MetricCard
          title="Features Identified"
          value="0"
          description="Waiting for analysis"
          icon={Zap}
        />
        <MetricCard
          title="API Endpoints"
          value="0"
          description="Waiting for analysis"
          icon={GitBranch}
        />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Key Metrics Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Files Analyzed"
          value={(analysis.files_analyzed || 0).toLocaleString()}
          description="Code files processed"
          icon={FileCode}
        />
        <MetricCard
          title="Components Found"
          value={(analysis.components_found || 0).toLocaleString()}
          description="Detected components"
          icon={Layers}
        />
        <MetricCard
          title="Features Identified"
          value={(analysis.features_identified || 0).toLocaleString()}
          description="Business features"
          icon={Zap}
        />
        <MetricCard
          title="API Endpoints"
          value={(analysis.api_endpoints_found || 0).toLocaleString()}
          description="Discovered endpoints"
          icon={GitBranch}
        />
      </div>

      {/* Additional Insights */}
      <div className="grid gap-4 md:grid-cols-3">
        <MetricCard
          title="Analysis Quality"
          value={(analysis as any).quality_score ? `${Math.round((analysis as any).quality_score * 100)}%` : "N/A"}
          description="Confidence score"
          icon={ShieldCheck}
          valueClassName={(analysis as any).quality_score && (analysis as any).quality_score >= 0.8 ? "text-green-600 dark:text-green-400" : ""}
        />
        <MetricCard
          title="Processing Time"
          value={analysis.completed_at && analysis.started_at 
            ? `${Math.round((new Date(analysis.completed_at).getTime() - new Date(analysis.started_at).getTime()) / 60000)} min`
            : "N/A"}
          description="Analysis duration"
          icon={TrendingUp}
        />
        <MetricCard
          title="Last Updated"
          value={analysis.completed_at 
            ? new Date(analysis.completed_at).toLocaleDateString()
            : "Never"}
          description="Most recent analysis"
        />
      </div>
    </div>
  );
}

