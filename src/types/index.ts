export type MatterStatus = 'Open' | 'Closed' | 'Archived';
export type MatterType = 'Litigation' | 'Employment' | 'Corporate' | 'Real Estate' | 'Intellectual Property' | 'Other';

export interface User {
  id: string;
  email: string;
  full_name: string;
  avatar_url?: string;
  role: 'Attorney' | 'Associate' | 'Admin';
}

export interface Matter {
  id: string;
  matter_id: string; // e.g., MAT-000001
  name: string;
  client_name: string;
  status: MatterStatus;
  type: MatterType;
  description?: string;
  created_at: string;
  updated_at: string;
}

export interface Folder {
  id: string;
  matter_id: string;
  parent_id: string | null;
  name: string;
  created_at: string;
}

export interface File {
  id: string;
  folder_id: string;
  matter_id: string;
  name: string;
  size: number;
  type: string;
  url: string;
  created_at: string;
  updated_at: string;
}

export interface Message {
  id: string;
  session_id: string;
  role: 'user' | 'assistant';
  content: string;
  created_at: string;
}

export interface ChatSession {
  id: string;
  title: string;
  matter_id?: string;
  created_at: string;
  updated_at: string;
}

export interface LegalInsight {
  id: string;
  type: 'Executive Summary' | 'Key Legal Issue' | 'Important Clause' | 'Risk Area' | 'Suggested Argument' | 'Timeline' | 'Recommendation';
  title: string;
  content: string;
  priority: 'High' | 'Medium' | 'Low';
}

export interface MatterBrief {
  id: string;
  matter_id: string;
  insights: LegalInsight[];
  created_at: string;
}
