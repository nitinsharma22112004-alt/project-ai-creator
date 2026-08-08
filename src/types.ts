export interface Persona {
  name: string;
  domain: string;
  bio?: string;
  tone?: string;
  topics?: string[];
  editorialStandards?: string;
}

export interface Post {
  id: string;
  createdAt: string; // ISO 8601 UTC timestamp
  text: string;
  rationale: string;
  sources: string[];
  title?: string;
  tags?: string[];
  candidateId?: string;
}

export type RejectionCategory = 
  | 'Low Technical Depth' 
  | 'Sensationalized / Hype' 
  | 'Redundant / Duplicate' 
  | 'Off-Domain' 
  | 'Lacks Timeliness';

export interface CandidateTopic {
  id: string;
  title: string;
  snippet: string;
  source: string;
  discoveredAt: string;
  status: 'published' | 'rejected' | 'pending';
  evaluationScore: number; // 0 - 100
  decisionReason: string;
  rejectionCategory?: RejectionCategory;
}

export interface EditorialLog {
  id: string;
  agentId: string;
  timestamp: string; // ISO 8601 UTC
  cycleType: 'autonomous_timer' | 'init' | 'manual_trigger';
  candidatesDiscovered: number;
  candidatesApproved: number;
  candidatesRejected: number;
  evaluations: CandidateTopic[];
  summaryNote: string;
}

export interface MemoryItem {
  id: string;
  concept: string;
  recordedAt: string;
  relatedPostId?: string;
  type: 'key_insight' | 'evolving_stance' | 'covered_topic' | 'filtered_pattern';
  details: string;
}

export interface PlatformDestination {
  id: string;
  type: 'x_twitter' | 'linkedin' | 'webhook' | 'slack' | 'discord';
  name: string;
  enabled: boolean;
  webhookUrl?: string;
  apiKey?: string;
  lastStatus?: 'success' | 'failed' | 'idle';
  lastDispatchedAt?: string;
}

export interface AgentSettings {
  autoPublishIntervalMinutes: number;
  isAutonomousActive: boolean;
  destinations?: PlatformDestination[];
}

export interface AgentData {
  agentId: string;
  persona: Persona;
  createdAt: string;
  lastActive: string;
  posts: Post[];
  editorialLogs: EditorialLog[];
  memories: MemoryItem[];
  settings: AgentSettings;
}

export interface InitRequest {
  persona: Persona;
}

export interface InitResponse {
  agentId: string;
}

export interface FeedResponse {
  posts: Post[];
}
