/**
 * Code Metrics Dashboard with Charts
 * Displays quality metrics, complexity, and trends using Recharts
 */

"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@components/ui/card";
import {
  RadialBarChart,
  RadialBar,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import type { CodeMetrics } from "../_types";

type CodeMetricsDashboardProps = {
  metrics: CodeMetrics;
};

const COLORS = {
  primary: "#6366f1",
  success: "#10b981",
  warning: "#f59e0b",
  danger: "#ef4444",
};

export function CodeMetricsDashboard({ metrics }: CodeMetricsDashboardProps) {
  // Prepare data for radial chart (overall scores)
  const radialData = [
    {
      name: "Quality",
      value: metrics.quality_score,
      fill: COLORS.primary,
    },
    {
      name: "Maintainability",
      value: metrics.maintainability_score,
      fill: COLORS.success,
    },
    {
      name: "Complexity",
      value: 100 - metrics.complexity_score, // Invert so lower is better
      fill: COLORS.warning,
    },
    {
      name: "Security",
      value: metrics.security_score,
      fill: COLORS.danger,
    },
  ];

  // Prepare data for bar chart
  const barData = [
    {
      metric: "Quality",
      score: metrics.quality_score,
    },
    {
      metric: "Maintainability",
      score: metrics.maintainability_score,
    },
    {
      metric: "Complexity",
      score: metrics.complexity_score,
    },
    {
      metric: "Security",
      score: metrics.security_score,
    },
  ];

  // Get score color
  const getScoreColor = (score: number) => {
    if (score >= 80) return COLORS.success;
    if (score >= 60) return COLORS.warning;
    return COLORS.danger;
  };

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {/* Overall Scores - Radial Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Overall Scores</CardTitle>
          <CardDescription>
            Key quality metrics at a glance
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <RadialBarChart
              cx="50%"
              cy="50%"
              innerRadius="10%"
              outerRadius="80%"
              barSize={15}
              data={radialData}
            >
              <RadialBar
                label={{ position: "insideStart", fill: "#fff", fontSize: 12 }}
                background
                dataKey="value"
              />
              <Legend
                iconSize={10}
                layout="vertical"
                verticalAlign="middle"
                align="right"
              />
            </RadialBarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Metric Breakdown - Bar Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Metric Breakdown</CardTitle>
          <CardDescription>
            Detailed comparison of all metrics
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis 
                dataKey="metric" 
                className="text-xs" 
                tick={{ fill: "hsl(var(--muted-foreground))" }}
              />
              <YAxis 
                domain={[0, 100]} 
                className="text-xs"
                tick={{ fill: "hsl(var(--muted-foreground))" }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--background))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "6px",
                }}
              />
              <Bar dataKey="score" fill={COLORS.primary} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Individual Score Cards */}
      <Card>
        <CardHeader>
          <CardTitle>Quality Score</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div
              className="text-4xl font-bold"
              style={{ color: getScoreColor(metrics.quality_score) }}
            >
              {metrics.quality_score}
              <span className="text-2xl text-muted-foreground">/100</span>
            </div>
            <div className="text-right text-sm text-muted-foreground">
              <div>Code quality and best practices</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Maintainability</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div
              className="text-4xl font-bold"
              style={{ color: getScoreColor(metrics.maintainability_score) }}
            >
              {metrics.maintainability_score}
              <span className="text-2xl text-muted-foreground">/100</span>
            </div>
            <div className="text-right text-sm text-muted-foreground">
              <div>Ease of maintenance and updates</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Complexity Score</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div
              className="text-4xl font-bold"
              style={{ color: getScoreColor(metrics.complexity_score) }}
            >
              {metrics.complexity_score}
              <span className="text-2xl text-muted-foreground">/100</span>
            </div>
            <div className="text-right text-sm text-muted-foreground">
              <div>Code complexity and structure</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Security Score</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div
              className="text-4xl font-bold"
              style={{ color: getScoreColor(metrics.security_score) }}
            >
              {metrics.security_score}
              <span className="text-2xl text-muted-foreground">/100</span>
            </div>
            <div className="text-right text-sm text-muted-foreground">
              <div>Security and vulnerability assessment</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

