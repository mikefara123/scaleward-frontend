/**
 * API endpoints for Knowledge Base feature
 * Note: baseURL already includes /api/v1
 */

export const knowledgeBaseEndpoints = {
  // Knowledge Base
  list: "/knowledge-base/knowledge-bases/",
  detail: (id: number) => `/knowledge-base/knowledge-bases/${id}/`,
  byProject: (projectId: number) =>
    `/knowledge-base/knowledge-bases/project/${projectId}/`,
  analyze: (id: number) =>
    `/knowledge-base/knowledge-bases/${id}/analyze/`,
  status: (id: number) => `/knowledge-base/knowledge-bases/${id}/status/`,
  comprehensiveAudit: (id: number) =>
    `/knowledge-base/knowledge-bases/${id}/comprehensive_audit/`,
  search: (id: number) => `/knowledge-base/knowledge-bases/${id}/search/`,
  configureRepositories: (id: number) =>
    `/knowledge-base/knowledge-bases/${id}/configure-repositories/`,
  repositories: (id: number) =>
    `/knowledge-base/knowledge-bases/${id}/repositories/`,

  // Analyses
  analyses: {
    list: "/knowledge-base/analyses/",
    detail: (id: number) => `/knowledge-base/analyses/${id}/`,
    byKnowledgeBase: (kbId: number) =>
      `/knowledge-base/analyses/knowledge-base/${kbId}/`,
  },

  // Artifacts
  artifacts: {
    list: "/knowledge-base/artifacts/",
    detail: (id: number) => `/knowledge-base/artifacts/${id}/`,
    byAnalysis: (analysisId: number) =>
      `/knowledge-base/artifacts/analysis/${analysisId}/`,
    byType: (kbId: number, artifactType: string) =>
      `/knowledge-base/artifacts/knowledge-base/${kbId}/type/${artifactType}/`,
  },

  // Documents
  documents: {
    list: "/knowledge-base/documents/",
    detail: (id: number) => `/knowledge-base/documents/${id}/`,
    create: "/knowledge-base/documents/",
    update: (id: number) => `/knowledge-base/documents/${id}/`,
    delete: (id: number) => `/knowledge-base/documents/${id}/`,
    byKnowledgeBase: (kbId: number) =>
      `/knowledge-base/documents/knowledge-base/${kbId}/`,
  },
} as const;

