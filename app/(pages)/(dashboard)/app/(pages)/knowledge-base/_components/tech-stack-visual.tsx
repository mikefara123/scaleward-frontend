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
  const categories = techStack.categories || {
    Frontend: techStack.technologies.filter((t) =>
      ["React", "Vue.js", "Angular", "Next.js", "TypeScript"].includes(t)
    ),
    Backend: techStack.technologies.filter((t) =>
      ["Django", "Flask", "FastAPI", "Express.js", "Node.js", "Python"].includes(t)
    ),
    Tools: techStack.technologies.filter((t) =>
      !["React", "Vue.js", "Angular", "Next.js", "TypeScript", "Django", "Flask", "FastAPI", "Express.js", "Node.js", "Python"].includes(t)
    ),
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Technology Stack</CardTitle>
        <CardDescription>
          Technologies and frameworks used in this project
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Summary Stats */}
        <div className="grid grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold">{techStack.stats.total_files}</div>
            <div className="text-xs text-muted-foreground">Total Files</div>
          </div>
          <div>
            <div className="text-2xl font-bold">{techStack.stats.code_files}</div>
            <div className="text-xs text-muted-foreground">Code Files</div>
          </div>
          <div>
            <div className="text-2xl font-bold">
              {Object.keys(techStack.stats.languages).length}
            </div>
            <div className="text-xs text-muted-foreground">Languages</div>
          </div>
          <div>
            <div className="text-2xl font-bold">{techStack.technologies.length}</div>
            <div className="text-xs text-muted-foreground">Technologies</div>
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
        {techStack.stats.languages && Object.keys(techStack.stats.languages).length > 0 && (
          <>
            <Separator />
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">Language Distribution</h4>
              <div className="space-y-2">
                {Object.entries(techStack.stats.languages)
                  .sort(([, a], [, b]) => b - a)
                  .map(([lang, count]) => {
                    const total = Object.values(techStack.stats.languages).reduce(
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
      </CardContent>
    </Card>
  );
}

