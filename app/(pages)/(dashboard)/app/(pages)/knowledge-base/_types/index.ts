/**
 * Type definitions for Knowledge Base feature
 */

export type AnalysisStatus =
  | "pending"
  | "cloning"
  | "parsing"
  | "analyzing"
  | "generating_docs"
  | "completed"
  | "failed"
  | "cancelled";

export type AnalysisType =
  | "initial"
  | "incremental"
  | "light_audit"
  | "comprehensive_audit"
  | "manual";

export type ArtifactType =
  | "architecture"
  | "component_schema"
  | "feature_map"
  | "api_documentation"
  | "dependency_graph"
  | "metrics"
  | "audit_report"
  | "tech_stack"
  | "repo_architecture";

export type DocumentType =
  | "note"
  | "guide"
  | "specification"
  | "architecture"
  | "api_doc"
  | "other";

// Repository configuration types (defined before KnowledgeBase since it references them)
export type RepositoryType =
  | "frontend"
  | "backend"
  | "mobile"
  | "monorepo"
  | "fullstack"
  | "library"
  | "other"
  | "unknown";

export type KnowledgeBaseRepository = {
  id: number;
  github_repository: number;
  repo_name: string;
  repo_owner: string;
  repo_url: string;
  branch: string;
  repository_type: RepositoryType;
  repository_type_display: string;
  is_primary: boolean;
  order: number;
  detection_confidence: number;
  created_at: string;
  updated_at: string;
};

export type KnowledgeBase = {
  id: number;
  project: number;
  project_name: string;
  auto_update_enabled: boolean;
  analysis_config: Record<string, unknown>;
  embedding_model: string;
  ai_provider: "claude" | "gpt4" | "both";
  last_analyzed_at: string | null;
  latest_analysis: LatestAnalysis | null;
  configured_repositories: KnowledgeBaseRepository[];
  repository_count: number;
  created_at: string;
  updated_at: string;
};

export type LatestAnalysis = {
  id: number;
  status: AnalysisStatus;
  analysis_type: AnalysisType;
  progress_percentage: number;
  created_at: string;
};

export type CodebaseAnalysis = {
  id: number;
  knowledge_base_id: number;
  status: AnalysisStatus;
  status_display: string;
  analysis_type: AnalysisType;
  progress_percentage: number;
  current_step: string;
  celery_task_id: string;
  started_at: string | null;
  completed_at: string | null;
  static_analysis_complete: boolean;
  static_analysis_status: "not_started" | "in_progress" | "completed" | "failed";
  ai_analysis_status: "not_started" | "pending" | "in_progress" | "completed" | "skipped" | "failed";
  ai_started_at: string | null;
  ai_completed_at: string | null;
  files_analyzed: number;
  components_found: number;
  features_identified: number;
  api_endpoints_found: number;
  error_message: string;
  error_details: Record<string, unknown>;
  created_at: string;
  updated_at: string;
};

export type AnalysisArtifact = {
  id: number;
  analysis_id: number;
  artifact_type: ArtifactType;
  artifact_type_display: string;
  data: Record<string, unknown>;
  mongodb_id: string;
  chromadb_collection: string;
  file_paths: string[];
  created_at: string;
  updated_at: string;
};

export type CodebaseDocument = {
  id: number;
  knowledge_base: number;
  title: string;
  content: string;
  document_type: DocumentType;
  tags: string[];
  created_by: number;
  created_by_name: string;
  mongodb_id: string;
  created_at: string;
  updated_at: string;
};

// Architecture visualization types
export type ArchitectureNode = {
  id: string;
  type: string;
  data: {
    label: string;
    description?: string;
  };
  position: {
    x: number;
    y: number;
  };
};

export type ArchitectureEdge = {
  id: string;
  source: string;
  target: string;
  label?: string;
};

export type ArchitectureDiagram = {
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
};

// Component schema types
export type Component = {
  name: string;
  type: string;
  file: string;
  language: string;
};

export type FileTreeItem = {
  path: string;
  name: string;
  extension: string;
  size: number;
};

export type ComponentSchema = {
  components: Component[];
  file_tree: FileTreeItem[];
};

// Feature map types
export type Feature = {
  name: string;
  description?: string;
  confidence?: number;
};

export type BusinessFlow = {
  name: string;
  steps: string[];
};

export type FeatureMap = {
  features: Feature[];
  business_flows: BusinessFlow[];
  flow_diagrams?: FlowDiagram[];
};

export type FlowDiagram = {
  name: string;
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
};

// API documentation types
export type ApiEndpoint = {
  path: string;
  method: string;
  description?: string;
  params?: Record<string, unknown>;
};

export type ApiDocumentation = {
  endpoints: ApiEndpoint[];
  api_patterns: string[];
  endpoint_tree?: Record<string, unknown>;
};

// Tech stack types
export type TechStack = {
  // New categorized framework structure
  frameworks: {
    backend: string[];
    frontend: string[];
    mobile: string[];
  };
  primary_frameworks: {
    backend?: string;
    frontend?: string;
    mobile?: string;
  };
  confidence_scores: Record<string, number>;
  
  // Existing structure maintained for compatibility
  tools: string[];
  databases: string[];
  languages: Record<string, number>;
  all_technologies: string[];
  primary_language: string;
  is_monorepo: boolean;
  is_fullstack: boolean;
  
  // Legacy fields for backwards compatibility
  technologies?: string[];
  stats?: {
    total_files?: number;
    code_files?: number;
    total_lines?: number;
    languages: Record<string, number>;
  };
  categories?: Record<string, string[]>;
};

// Repository Architecture types
export type RepoArchitectureRepository = {
  id: string;
  name: string;
  type: RepositoryType;
  confidence: number;
  is_primary?: boolean;
  tech_stack?: {
    frameworks?: string[]; // Flat array for display compatibility
    primary_language?: string;
    frameworks_categorized?: {
      // Original categorized structure (optional, for future use)
      frontend?: string[];
      backend?: string[];
      mobile?: string[];
    };
  };
};

export type RepoArchitectureConnection = {
  from: string;
  to: string;
  type: string;
  confidence: number;
  evidence?: string[];
};

export type RepoArchitecture = {
  repositories: {
    frontend: RepoArchitectureRepository[];
    backend: RepoArchitectureRepository[];
    other: RepoArchitectureRepository[];
    all: RepoArchitectureRepository[];
  };
  connections: RepoArchitectureConnection[];
  layout: string;
  summary: {
    total_repos: number;
    total_connections: number;
    has_frontend: boolean;
    has_backend: boolean;
    architecture_type: string;
  };
};

// Metrics types
export type CodeMetrics = {
  quality_score: number;
  maintainability_score: number;
  complexity_score: number;
  security_score: number;
  quality_metrics?: {
    maintainability_score: number;
    code_coverage: number;
    documentation_ratio: number;
    file_organization: number;
  };
  complexity_analysis?: {
    average_complexity: number;
    complexity_score: number;
    high_complexity_files: string[];
  };
};

// Audit types
export type AuditReport = {
  audit_type: "light" | "comprehensive";
  overall_score: number;
  quality_metrics: Record<string, unknown>;
  security_checks?: Record<string, unknown>;
  security_analysis?: {
    security_score: number;
    vulnerabilities: {
      critical: unknown[];
      high: unknown[];
      medium: unknown[];
      low: unknown[];
    };
  };
  complexity_analysis?: Record<string, unknown>;
  recommendations: string[] | RecommendationItem[];
  action_items?: ActionItem[];
};

export type RecommendationItem = {
  priority: "high" | "medium" | "low";
  category: string;
  title: string;
  description: string;
  action: string;
};

export type ActionItem = {
  priority: "high" | "medium" | "low";
  category: string;
  title: string;
  estimated_effort: string;
  impact: "high" | "medium" | "low";
};

// Request/Response types
export type TriggerAnalysisRequest = {
  analysis_type?: AnalysisType;
  include_embeddings?: boolean;
  include_audit?: boolean;
};

export type TriggerAnalysisResponse = {
  message: string;
  analysis_id: number;
  task_id: string;
};

export type SemanticSearchRequest = {
  query: string;
  n_results?: number;
};

export type SemanticSearchResult = {
  content: string;
  metadata: {
    file_path: string;
    language: string;
    component: string;
    start_line: number;
    end_line: number;
  };
  distance: number;
};

export type SemanticSearchResponse = {
  query: string;
  results: SemanticSearchResult[];
};

// Hook options types
export type UseGetKnowledgeBaseOptions = {
  projectId: number;
  enabled?: boolean;
};

export type UseGetAnalysisStatusOptions = {
  knowledgeBaseId: number;
  enabled?: boolean;
  refetchInterval?: number;
};

export type UseGetArtifactsOptions = {
  knowledgeBaseId: number;
  artifactType?: ArtifactType;
  enabled?: boolean;
};

export type UseCreateDocumentData = {
  knowledge_base: number;
  title: string;
  content: string;
  document_type: DocumentType;
  tags?: string[];
};

export type UseUpdateDocumentData = {
  title?: string;
  content?: string;
  document_type?: DocumentType;
  tags?: string[];
};

export type ConfigureRepositoriesRequest = {
  repositories: Array<{
    github_repo_id: number;
    branch: string;
    is_primary?: boolean;
  }>;
};

export type GitHubRepository = {
  id: number;
  repo_name: string;
  repo_owner: string;
  repo_url: string;
  is_private: boolean;
};

export type GitHubBranch = {
  name: string;
  commit: {
    sha: string;
    url: string;
  };
  protected: boolean;
};

