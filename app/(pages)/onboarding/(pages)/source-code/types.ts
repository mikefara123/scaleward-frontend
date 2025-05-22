export type SourceCodeMethod = "zip_upload" | "github_oauth" | "github_manual";

export type UploadZipResponse = {
  message: string;
  connection_id: string;
  file_id: string;
  file_url: string;
  file_name: string;
  file_size: number;
};

export type AddCollaboratorResponse = {
  service_account: string;
  next_steps: string;
  message: string;
};

export type SourceCodeConnectionsResponse = {
  id: number;
  project: number;
  user: number;
  connection_type: SourceCodeMethod;
  connection_type_display: string;
  created_at: string;
  updated_at: string;
};
