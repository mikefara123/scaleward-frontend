/**
 * Audit Dashboard Component
 * Displays security scores, quality metrics, and audit results
 */

"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@components/ui/card";
import { Button } from "@components/ui/button";
import { Badge } from "@components/ui/badge";
import { Alert, AlertDescription } from "@components/ui/alert";
import { ShieldCheck, ShieldAlert, AlertTriangle, Info, CheckCircle2 } from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
  Tooltip,
} from "recharts";
import type { AuditReport } from "../_types";

type AuditDashboardProps = {
  audit: AuditReport;
  onTriggerComprehensiveAudit?: () => void;
  isComprehensiveAuditLoading?: boolean;
};

const COLORS = {
  critical: "#ef4444",
  high: "#f59e0b",
  medium: "#eab308",
  low: "#10b981",
  info: "#3b82f6",
};

export function AuditDashboard({
  audit,
  onTriggerComprehensiveAudit,
  isComprehensiveAuditLoading,
}: AuditDashboardProps) {
  // Prepare radar chart data
  const radarData = [
    {
      metric: "Quality",
      score: audit.quality_metrics?.maintainability_score || 0,
    },
    {
      metric: "Security",
      score: audit.security_analysis?.security_score || audit.security_checks?.security_score || 0,
    },
    {
      metric: "Complexity",
      score: audit.complexity_analysis?.complexity_score || 0,
    },
    {
      metric: "Documentation",
      score: audit.quality_metrics?.documentation_ratio || 50,
    },
    {
      metric: "Organization",
      score: audit.quality_metrics?.file_organization || 0,
    },
  ];

  // Get vulnerability distribution
  const vulnerabilities = audit.security_analysis?.vulnerabilities || {
    critical: [],
    high: [],
    medium: [],
    low: [],
  };

  const vulnerabilityData = [
    { name: "Critical", value: vulnerabilities.critical.length, color: COLORS.critical },
    { name: "High", value: vulnerabilities.high.length, color: COLORS.high },
    { name: "Medium", value: vulnerabilities.medium.length, color: COLORS.medium },
    { name: "Low", value: vulnerabilities.low.length, color: COLORS.low },
  ].filter((item) => item.value > 0);

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600 dark:text-green-400";
    if (score >= 60) return "text-yellow-600 dark:text-yellow-400";
    return "text-red-600 dark:text-red-400";
  };

  const getScoreVariant = (score: number): "default" | "secondary" | "destructive" => {
    if (score >= 80) return "default";
    if (score >= 60) return "secondary";
    return "destructive";
  };

  return (
    <div className="space-y-4">
      {/* Overall Score Card */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Overall Audit Score</CardTitle>
              <CardDescription>
                {audit.audit_type === "light" ? "Light" : "Comprehensive"} Audit Results
              </CardDescription>
            </div>
            {audit.audit_type === "light" && onTriggerComprehensiveAudit && (
              <Button
                onClick={onTriggerComprehensiveAudit}
                disabled={isComprehensiveAuditLoading}
                variant="outline"
              >
                {isComprehensiveAuditLoading
                  ? "Running..."
                  : "Get Comprehensive Audit"}
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center">
            <div className="relative">
              <div
                className={`text-7xl font-bold ${getScoreColor(audit.overall_score)}`}
              >
                {audit.overall_score}
              </div>
              <div className="text-center text-muted-foreground text-sm mt-2">
                / 100
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Metrics Radar Chart & Vulnerability Pie Chart */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Quality Radar</CardTitle>
            <CardDescription>Multi-dimensional quality assessment</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={radarData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="metric" />
                <PolarRadiusAxis angle={90} domain={[0, 100]} />
                <Radar
                  name="Score"
                  dataKey="score"
                  stroke="#6366f1"
                  fill="#6366f1"
                  fillOpacity={0.6}
                />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Security Issues</CardTitle>
            <CardDescription>Vulnerability distribution by severity</CardDescription>
          </CardHeader>
          <CardContent>
            {vulnerabilityData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={vulnerabilityData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry) => `${entry.name}: ${entry.value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {vulnerabilityData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[300px] flex flex-col items-center justify-center text-center">
                <CheckCircle2 className="h-12 w-12 text-green-500 mb-2" />
                <p className="text-sm font-medium">No Security Issues Found</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Your codebase passed all security checks
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Recommendations */}
      {audit.recommendations && audit.recommendations.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Recommendations</CardTitle>
            <CardDescription>
              Suggested improvements for your codebase
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {audit.recommendations.map((rec, index) => {
              const isAdvanced = typeof rec === "object";
              const priority = isAdvanced ? rec.priority : "medium";
              const title = isAdvanced ? rec.title : rec;
              const description = isAdvanced ? rec.description : "";

              const getIcon = () => {
                if (priority === "high") return ShieldAlert;
                if (priority === "medium") return AlertTriangle;
                return Info;
              };

              const Icon = getIcon();

              return (
                <Alert key={index}>
                  <Icon className="h-4 w-4" />
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <div className="font-medium">{title}</div>
                      {description && (
                        <AlertDescription className="mt-1">
                          {description}
                        </AlertDescription>
                      )}
                    </div>
                    <Badge variant={getScoreVariant(
                      priority === "high" ? 50 : priority === "medium" ? 70 : 90
                    )}>
                      {priority}
                    </Badge>
                  </div>
                </Alert>
              );
            })}
          </CardContent>
        </Card>
      )}

      {/* Action Items (for comprehensive audit) */}
      {audit.action_items && audit.action_items.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Action Items</CardTitle>
            <CardDescription>
              Prioritized tasks to improve code quality
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {audit.action_items.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 border rounded-lg"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <Badge
                      variant={getScoreVariant(
                        item.priority === "high" ? 50 : item.priority === "medium" ? 70 : 90
                      )}
                    >
                      {item.priority}
                    </Badge>
                    <span className="font-medium">{item.title}</span>
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground">
                    {item.category} • Est. {item.estimated_effort} • {item.impact} impact
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}

