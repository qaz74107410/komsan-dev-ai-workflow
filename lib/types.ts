export interface User {
  id: string;
  email: string;
  name: string;
  credits_used: number;
  credits_total: number;
  credits_reset_date: string;
  created_at: string;
  updated_at: string;
}

export interface Workflow {
  id: number;
  name: string;
  description: string;
  price: number;
  webhook_id: string;
  category: string;
  features: string[];
  form_schema: FormSchema;
  icon: string;
  created_at: string;
  updated_at: string;
}

export interface FormSchema {
  fields: FormField[];
}

export interface FormField {
  name: string;
  type: 'text' | 'textarea' | 'select' | 'number' | 'file';
  label: string;
  required: boolean;
  placeholder?: string;
  options?: string[];
  accept?: string;
}

export interface Purchase {
  id: string;
  user_id: string;
  workflow_id: number;
  purchased_at: string;
}

export interface Favorite {
  id: string;
  user_id: string;
  workflow_id: number;
  created_at: string;
}

export interface ExecutionHistory {
  id: string;
  execution_id: string;
  user_id: string;
  workflow_id: number;
  workflow_name: string;
  status: 'success' | 'failed' | 'processing' | 'queued';
  inputs: Record<string, any>;
  result?: Record<string, any>;
  execution_time?: string;
  error_message?: string;
  created_at: string;
  updated_at: string;
}

export interface UserCredits {
  used: number;
  total: number;
  resetDate: string;
  remaining: number;
}
