import { Matter, User, ChatSession, Message, Folder, File, LegalInsight } from '../types';
import { 
  PenTool, 
  SearchCode, 
  FileSearch, 
  Scale, 
  BrainCircuit 
} from 'lucide-react';

export const mockUser: User = {
  id: 'user-1',
  email: 'hishamalix@horizon.legal',
  full_name: 'hishamalix.amz',
  role: 'Enterprise',
  avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Hisham'
};

export const mockMatters: Matter[] = [
  {
    id: 'm1',
    matter_id: 'MAT-000001',
    name: 'General Documents',
    client_name: 'Internal',
    status: 'Open',
    type: 'Other',
    created_at: '2024-01-15T10:00:00Z',
    updated_at: '2024-05-10T09:00:00Z'
  },
  {
    id: 'm2',
    matter_id: 'MAT-000002',
    name: 'Hisham v. TechCorp',
    client_name: 'Syed Hisham',
    status: 'Open',
    type: 'Litigation',
    created_at: '2024-02-20T11:00:00Z',
    updated_at: '2024-05-09T14:30:00Z'
  },
  {
    id: 'm3',
    matter_id: 'MAT-000003',
    name: 'Marwan Restructuring',
    client_name: 'Marwan Al-Fayed',
    status: 'Open',
    type: 'Corporate',
    created_at: '2024-03-05T08:00:00Z',
    updated_at: '2024-05-08T16:45:00Z'
  },
  {
    id: 'm4',
    matter_id: 'MAT-000004',
    name: 'Simsons Murder Trial',
    client_name: 'Simsons Estate',
    status: 'Open',
    type: 'Litigation',
    created_at: '2024-04-10T15:00:00Z',
    updated_at: '2024-05-07T12:00:00Z'
  },
  {
    id: 'm5',
    matter_id: 'MAT-000005',
    name: 'Malia Murder Investigation',
    client_name: 'Malia Harris',
    status: 'Closed',
    type: 'Litigation',
    created_at: '2023-11-12T09:00:00Z',
    updated_at: '2024-01-05T10:00:00Z'
  }
];

export const mockFolders: Folder[] = [
  { id: 'f1', matter_id: 'm2', parent_id: null, name: 'Pleadings', created_at: '2024-02-21T10:00:00Z' },
  { id: 'f2', matter_id: 'm2', parent_id: null, name: 'Evidence', created_at: '2024-02-21T10:05:00Z' },
  { id: 'f3', matter_id: 'm2', parent_id: 'f2', name: 'Digital', created_at: '2024-02-22T09:00:00Z' }
];

export const mockFiles: File[] = [
  { id: 'fi1', folder_id: 'f1', matter_id: 'm2', name: 'Complaint_Final.pdf', size: 1250000, type: 'pdf', url: '#', created_at: '2024-02-21T11:00:00Z', updated_at: '2024-02-21T11:00:00Z' },
  { id: 'fi2', folder_id: 'f1', matter_id: 'm2', name: 'Answer_to_Complaint.pdf', size: 850000, type: 'pdf', url: '#', created_at: '2024-03-15T14:00:00Z', updated_at: '2024-03-15T14:00:00Z' }
];

export const mockChats: ChatSession[] = [
  { id: 'chat-1', title: 'Clause Analysis - TechCorp', matter_id: 'm2', created_at: '2024-05-10T10:00:00Z', updated_at: '2024-05-10T10:00:00Z' },
  { id: 'chat-2', title: 'Restructuring Strategy', matter_id: 'm3', created_at: '2024-05-09T15:00:00Z', updated_at: '2024-05-09T15:00:00Z' }
];

export const mockMessages: Message[] = [
  { id: 'msg-1', session_id: 'chat-1', role: 'user', content: 'Can you identify risky clauses in the TechCorp agreement?', created_at: '2024-05-10T10:01:00Z' },
  { id: 'msg-2', session_id: 'chat-1', role: 'assistant', content: 'I have analyzed the TechCorp Service Agreement. Here are the primary risk areas: \n\n1. **Indemnity Clause (Section 8.2)**: The current phrasing is overly broad, holding the client liable for "any and all claims" without standard carve-outs for gross negligence.\n2. **Termination for Convenience (Section 12.1)**: TechCorp has a 30-day window while your client is locked in for 12 months.', created_at: '2024-05-10T10:02:00Z' }
];

export const suggestedPrompts = [
  { label: "Draft a legal notice", icon: PenTool },
  { label: "Identify risky clauses", icon: SearchCode },
  { label: "Summarize this agreement", icon: FileSearch },
  { label: "Generate counter arguments", icon: Scale },
  { label: "Review indemnity clause", icon: BrainCircuit },
];

export const mockInsights: LegalInsight[] = [
  {
    id: 'i1',
    type: 'Executive Summary',
    title: 'Matter Overview',
    content: 'This litigation involves a breach of contract claim by Hisham against TechCorp regarding failed software implementation milestones.',
    priority: 'Medium'
  },
  {
    id: 'i2',
    type: 'Risk Area',
    title: 'Limitation of Liability',
    content: 'Section 14 of the master agreement may cap damages at 12 months of fees, potentially limiting recovery below actual losses.',
    priority: 'High'
  },
  {
    id: 'i3',
    type: 'Suggested Argument',
    title: 'Frustration of Purpose',
    content: 'Argue that TechCorp\'s fundamental failure to deliver core modules constitutes a total failure of consideration.',
    priority: 'Medium'
  }
];
