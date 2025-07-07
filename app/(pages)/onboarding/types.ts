import { Project } from "@projects/_types";

export type Message = {
  message: string;
  metadata: OnboardingMetaData;
  timestamp: string;
  type: "chat_message";
  user_info: {
    email: string;
    full_name: string;
    id: string;
  };
};

export type MetaDataOptions = {
  information: string;
  is_collected: boolean;
  key: string;
  title: string;
};
export type OnboardingMetaData = {
  project_status: {
    collected_data: {
      meta_data: {
        conversation_enough: boolean;
        collected_data: {
          optional: MetaDataOptions[];
          required: MetaDataOptions[];
        };
      };
      text: string;
    };
  };
  has_required_data: boolean;
  project_created: boolean;
  project: Project;
};

export type OnboardingStatus = {
  completion_percentage: number;
  is_onboarding_complete: boolean;
  next_recommended_action: string;
  project_id: number;
  project_name: string;
  onboarding_steps: {
    has_project: boolean;
    is_payment_method_added: boolean;
    is_profile_completed: boolean;
    is_source_code_added: boolean;
  };
};
