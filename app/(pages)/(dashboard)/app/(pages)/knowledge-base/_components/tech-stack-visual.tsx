/**
 * Technology Stack Visualization
 * Displays tech stack with categorized frameworks and confidence indicators
 */

import { Badge } from "@components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@components/ui/tabs";
import { Separator } from "@components/ui/separator";
import { Progress } from "@components/ui/progress";
import { Crown, Server, Monitor, Smartphone } from "lucide-react";
import type { TechStack } from "../_types";

type TechStackVisualProps = {
  techStack: TechStack;
};

// Map technology names to colors and icons
const getTechColor = (tech: string): string => {
  const colorMap: Record<string, string> = {
    // Frontend Frameworks
    React: "bg-blue-500 text-white",
    "Next.js": "bg-black text-white",
    "Vue.js": "bg-green-500 text-white",
    Angular: "bg-red-500 text-white",
    ViteJS: "bg-purple-600 text-white",
    
    // Backend Frameworks
    Django: "bg-green-700 text-white",
    Flask: "bg-gray-700 text-white",
    FastAPI: "bg-teal-600 text-white",
    Express: "bg-yellow-600 text-white",
    NestJS: "bg-red-600 text-white",
    
    // Mobile Frameworks
    "React Native": "bg-blue-600 text-white",
    Flutter: "bg-blue-400 text-white",
    "Android SDK": "bg-green-600 text-white",
    
    // Languages
    Python: "bg-blue-400 text-white",
    JavaScript: "bg-yellow-400 text-black",
    TypeScript: "bg-blue-600 text-white",
    Dart: "bg-blue-300 text-white",
    Java: "bg-orange-600 text-white",
    Kotlin: "bg-purple-700 text-white",
    Go: "bg-cyan-600 text-white",
    
    // Databases
    PostgreSQL: "bg-blue-700 text-white",
    MongoDB: "bg-green-600 text-white",
    Redis: "bg-red-600 text-white",
    MySQL: "bg-orange-500 text-white",
    
    // Tools
    Celery: "bg-green-500 text-white",
    Docker: "bg-blue-500 text-white",
    "React Query": "bg-red-400 text-white",
    Axios: "bg-purple-500 text-white",
    Zustand: "bg-orange-400 text-white",
    "Tailwind CSS": "bg-teal-500 text-white",
  };

  return colorMap[tech] || "bg-primary text-primary-foreground";
};

const getCategoryIcon = (category: string) => {
  switch (category) {
    case "backend":
      return <Server className="h-4 w-4" />;
    case "frontend":
      return <Monitor className="h-4 w-4" />;
    case "mobile":
      return <Smartphone className="h-4 w-4" />;
    default:
      return null;
  }
};

export function TechStackVisual({ techStack }: TechStackVisualProps) {
  // Validate techStack data
  if (!techStack || typeof techStack !== 'object') {
    console.log('TechStackVisual: No tech stack data provided');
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

  // Check if we have the new categorized structure or need to fall back to legacy
  const hasNewStructure = techStack.frameworks && 
    typeof techStack.frameworks === 'object' && 
    'backend' in techStack.frameworks;

  let categories: Record<string, string[]>;
  
  if (hasNewStructure) {
    // Use new categorized structure
    categories = {
      Backend: techStack.frameworks.backend || [],
      Frontend: techStack.frameworks.frontend || [],
      Mobile: techStack.frameworks.mobile || [],
      Tools: techStack.tools || [],
      Databases: techStack.databases || [],
    };
  } else {
    // Fall back to legacy structure detection
    const allFrameworks = Array.isArray(techStack.frameworks) ? techStack.frameworks : [];
    const frontendKeywords = ["React", "Vue", "Angular", "Next", "Nuxt", "Svelte", "Vite"];
    const backendKeywords = ["Django", "Flask", "FastAPI", "Express", "Nest"];
    const mobileKeywords = ["React Native", "Flutter", "Android"];
    
    const frontendFrameworks = allFrameworks.filter((f) =>
      frontendKeywords.some(keyword => f.includes(keyword))
    );
    
    const backendFrameworks = allFrameworks.filter((f) =>
      backendKeywords.some(keyword => f.includes(keyword))
    );

    const mobileFrameworks = allFrameworks.filter((f) =>
      mobileKeywords.some(keyword => f.includes(keyword))
    );
    
    categories = {
      Backend: backendFrameworks,
      Frontend: frontendFrameworks,
      Mobile: mobileFrameworks,
      Tools: techStack.tools || [],
      Databases: techStack.databases || [],
    };
  }

  // Get primary frameworks for display
  const primaryFrameworks = techStack.primary_frameworks || {};

  // Get language counts
  const languages = techStack.languages || {};
  const totalLanguages = Object.keys(languages).length;
  const allTechnologies = techStack.all_technologies || [];
  const totalTechnologies = allTechnologies.length;
  
  // Check if we have any meaningful data
  const hasFrameworkData = hasNewStructure ? 
    Object.values(techStack.frameworks || {}).some(arr => Array.isArray(arr) && arr.length > 0) :
    Object.values(categories).some(arr => arr.length > 0);
  
  const hasData = totalLanguages > 0 || totalTechnologies > 0 || hasFrameworkData ||
    Object.keys(primaryFrameworks).length > 0;

  // Debug logging to help troubleshoot the issue
  if (process.env.NODE_ENV === 'development') {
    console.log('TechStackVisual Debug:', {
      hasNewStructure,
      frameworks: techStack.frameworks,
      categories,
      hasData,
      totalLanguages,
      totalTechnologies,
      primaryFrameworks
    });
  }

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

        {/* Primary Frameworks Display */}
        {hasNewStructure && Object.keys(primaryFrameworks).length > 0 && (
          <>
            <div className="space-y-3">
              <h4 className="font-semibold text-sm flex items-center gap-2">
                <Crown className="h-4 w-4" />
                Primary Frameworks
              </h4>
              <div className="grid gap-3 md:grid-cols-3">
                {Object.entries(primaryFrameworks).map(([category, framework]) => {
                  const confidence = techStack.confidence_scores?.[framework] || 0;
                  return (
                    <div key={category} className="p-3 border rounded-lg space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        {getCategoryIcon(category)}
                        {category.charAt(0).toUpperCase() + category.slice(1)}
                      </div>
                      <Badge
                        className={`${getTechColor(framework)} text-xs`}
                        variant="secondary"
                      >
                        {framework}
                      </Badge>
                      {confidence > 0 && (
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="text-muted-foreground">Confidence</span>
                            <span className="text-muted-foreground">{Math.round(confidence * 100)}%</span>
                          </div>
                          <Progress value={confidence * 100} className="h-1" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
            <Separator />
          </>
        )}

        {/* Categorized Framework Display */}
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="frameworks">Frameworks</TabsTrigger>
            <TabsTrigger value="tools">Tools</TabsTrigger>
            <TabsTrigger value="languages">Languages</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            {/* All Categories */}
            {Object.entries(categories).map(([category, techs]) => {
              if (!techs || techs.length === 0) return null;

              return (
                <div key={category} className="space-y-2">
                  <h4 className="font-semibold text-sm flex items-center gap-2">
                    {category === "Backend" && <Server className="h-4 w-4" />}
                    {category === "Frontend" && <Monitor className="h-4 w-4" />}
                    {category === "Mobile" && <Smartphone className="h-4 w-4" />}
                    {category}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {techs.map((tech) => {
                      const confidence = techStack.confidence_scores?.[tech];
                      return (
                        <div key={tech} className="relative">
                          <Badge
                            variant="secondary"
                            className={getTechColor(tech)}
                          >
                            {tech}
                            {confidence && confidence > 0 && (
                              <span className="ml-1 text-xs opacity-75">
                                {Math.round(confidence * 100)}%
                              </span>
                            )}
                          </Badge>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </TabsContent>

          <TabsContent value="frameworks" className="space-y-4">
            {/* Framework Categories Only */}
            {["Backend", "Frontend", "Mobile"].map((category) => {
              const techs = categories[category];
              if (!techs || techs.length === 0) return null;

              return (
                <div key={category} className="space-y-2">
                  <h4 className="font-semibold text-sm flex items-center gap-2">
                    {getCategoryIcon(category.toLowerCase())}
                    {category}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {techs.map((tech) => {
                      const confidence = techStack.confidence_scores?.[tech];
                      const isPrimary = primaryFrameworks[category.toLowerCase() as keyof typeof primaryFrameworks] === tech;
                      return (
                        <div key={tech} className="relative">
                          <Badge
                            variant="secondary"
                            className={`${getTechColor(tech)} ${
                              isPrimary ? "ring-2 ring-yellow-400" : ""
                            }`}
                          >
                            {isPrimary && <Crown className="h-3 w-3 mr-1" />}
                            {tech}
                            {confidence && confidence > 0 && (
                              <span className="ml-1 text-xs opacity-75">
                                {Math.round(confidence * 100)}%
                              </span>
                            )}
                          </Badge>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </TabsContent>

          <TabsContent value="tools" className="space-y-4">
            {/* Tools and Databases */}
            {["Tools", "Databases"].map((category) => {
              const techs = categories[category];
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
          </TabsContent>

          <TabsContent value="languages" className="space-y-4">
            {/* Language Distribution */}
            {languages && Object.keys(languages).length > 0 ? (
              <div className="space-y-3">
                {Object.entries(languages)
                  .sort(([, a], [, b]) => b - a)
                  .map(([lang, count]) => {
                    const total = Object.values(languages).reduce(
                      (acc, val) => acc + val,
                      0
                    );
                    const percentage = ((count / total) * 100).toFixed(1);

                    return (
                      <div key={lang} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium">{lang}</span>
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
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                No language data available
              </div>
            )}
          </TabsContent>
        </Tabs>
        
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

