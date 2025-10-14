/**
 * Technology Stack Visualization
 * Displays tech stack with icons and categories
 */

import { Badge } from "@components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@components/ui/card";
import { Separator } from "@components/ui/separator";
import type { TechStack } from "../_types";

type TechStackVisualProps = {
  techStack: TechStack;
};

// Map technology names to colors
const getTechColor = (tech: string): string => {
  const colorMap: Record<string, string> = {
    // Frontend
    React: "bg-blue-500 text-white",
    "Next.js": "bg-black text-white",
    "Vue.js": "bg-green-500 text-white",
    Angular: "bg-red-500 text-white",
    TypeScript: "bg-blue-600 text-white",
    
    // Backend
    Django: "bg-green-700 text-white",
    Flask: "bg-gray-700 text-white",
    FastAPI: "bg-teal-600 text-white",
    "Express.js": "bg-yellow-600 text-white",
    "Node.js": "bg-green-600 text-white",
    
    // Languages
    Python: "bg-blue-400 text-white",
    JavaScript: "bg-yellow-400 text-black",
    
    // Database
    PostgreSQL: "bg-blue-700 text-white",
    MongoDB: "bg-green-600 text-white",
    Redis: "bg-red-600 text-white",
    
    // Tools
    Celery: "bg-green-500 text-white",
    Docker: "bg-blue-500 text-white",
  };

  return colorMap[tech] || "bg-primary text-primary-foreground";
};

export function TechStackVisual({ techStack }: TechStackVisualProps) {
  // Validate techStack data
  if (!techStack || typeof techStack !== 'object') {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Technology Stack</CardTitle>
          <CardDescription>No technology stack data available</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-40 text-muted-foreground">
            Run analysis to detect technology stack
          </div>
        </CardContent>
      </Card>
    );
  }
  
  // Use new structure (frameworks, tools, databases) or fall back to legacy (technologies)
  const allTechnologies = techStack.all_technologies || techStack.technologies || [];
  
  // Check if framework name contains any of these keywords (handles versions like "React 18", "Next.js 15")
  const frontendKeywords = ["React", "Vue", "Angular", "Next", "Nuxt", "Svelte"];
  const backendKeywords = ["Django", "Flask", "FastAPI", "Express", "Nest"];
  
  const frontendFrameworks = techStack.frameworks?.filter((f) =>
    frontendKeywords.some(keyword => f.includes(keyword))
  ) || [];
  
  const backendFrameworks = techStack.frameworks?.filter((f) =>
    backendKeywords.some(keyword => f.includes(keyword))
  ) || [];
  
  const categories = techStack.categories || {
    Frontend: frontendFrameworks,
    Backend: backendFrameworks,
    Tools: techStack.tools || [],
    Databases: techStack.databases || [],
  };

  // Get language counts - handle both new structure (languages) and legacy (stats.languages)
  const languages = techStack.languages || techStack.stats?.languages || {};
  const totalLanguages = Object.keys(languages).length;
  const totalTechnologies = allTechnologies.length;
  
  // Check if we have any meaningful data
  const hasData = totalLanguages > 0 || totalTechnologies > 0 || Object.values(categories).some(arr => arr.length > 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Technology Stack</CardTitle>
        <CardDescription>
          Technologies and frameworks used in this project
          {techStack.is_fullstack && " (Full-stack)"}
          {techStack.is_monorepo && " (Monorepo)"}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Summary Stats */}
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold">{totalLanguages}</div>
            <div className="text-xs text-muted-foreground">Languages</div>
          </div>
          <div>
            <div className="text-2xl font-bold">{totalTechnologies}</div>
            <div className="text-xs text-muted-foreground">Technologies</div>
          </div>
          <div>
            <div className="text-2xl font-bold">{techStack.primary_language || "N/A"}</div>
            <div className="text-xs text-muted-foreground">Primary Language</div>
          </div>
        </div>

        <Separator />

        {/* Technologies by Category */}
        {Object.entries(categories).map(([category, techs]) => {
          if (!techs || techs.length === 0) return null;

          return (
            <div key={category} className="space-y-2">
              <h4 className="font-semibold text-sm">{category}</h4>
              <div className="flex flex-wrap gap-2">
                {techs.map((tech) => (
                  <Badge
                    key={tech}
                    variant="secondary"
                    className={getTechColor(tech)}
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          );
        })}

        {/* Language Distribution */}
        {languages && Object.keys(languages).length > 0 && (
          <>
            <Separator />
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">Language Distribution</h4>
              <div className="space-y-2">
                {Object.entries(languages)
                  .sort(([, a], [, b]) => b - a)
                  .map(([lang, count]) => {
                    const total = Object.values(languages).reduce(
                      (acc, val) => acc + val,
                      0
                    );
                    const percentage = ((count / total) * 100).toFixed(1);

                    return (
                      <div key={lang} className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span>{lang}</span>
                          <span className="text-muted-foreground">
                            {count} files ({percentage}%)
                          </span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary transition-all"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          </>
        )}
        
        {/* Empty State if no meaningful data */}
        {!hasData && (
          <div className="flex items-center justify-center h-32 text-muted-foreground">
            <div className="text-center space-y-2">
              <p>No technology stack detected</p>
              <p className="text-sm">Analysis may still be in progress</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

