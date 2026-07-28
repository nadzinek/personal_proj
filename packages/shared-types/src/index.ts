// User Types
export interface User {
  id: string;
  email: string;
  fullName: string;
  role: 'student' | 'admin' | 'system_manager';
  preferences?: UserPreferences;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserPreferences {
  studyHours?: number;
  goals?: string[];
  notifications?: boolean;
}

// Schedule Types
export interface ClassSchedule {
  id: string;
  userId: string;
  courseName: string;
  instructor: string;
  dayOfWeek: string;
  startTime: string;
  endTime: string;
  location: string;
  createdAt: Date;
}

// Task Types
export interface Task {
  id: string;
  userId: string;
  title: string;
  description?: string;
  dueDate: Date;
  priority: 'low' | 'medium' | 'high';
  status: 'pending' | 'in_progress' | 'completed';
  source: 'manual' | 'ai_suggested';
  tags?: TaskTag[];
  createdAt: Date;
  updatedAt: Date;
}

export interface TaskTag {
  id: string;
  taskId: string;
  label: string;
}

// AI Study Plan Types
export interface AIStudyPlan {
  id: string;
  userId: string;
  planDate: Date;
  status: 'pending' | 'approved' | 'rejected' | 'edited';
  rawAiResponse: any;
  items: AIPlanItem[];
  createdAt: Date;
}

export interface AIPlanItem {
  id: string;
  planId: string;
  taskRef: string;
  suggestedStart: string;
  suggestedEnd: string;
  rationale: string;
}

// Productivity Types
export interface ProductivityLog {
  id: string;
  userId: string;
  logDate: Date;
  tasksCompleted: number;
  focusMinutes: number;
  metrics?: any;
}

// Notification Types
export interface Notification {
  id: string;
  userId: string;
  type: string;
  message: string;
  isRead: boolean;
  createdAt: Date;
}

// Admin Types
export interface AdminActivityLog {
  id: string;
  actorUserId: string;
  action: string;
  targetEntity: string;
  targetId: string;
  createdAt: Date;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
}

export interface ApiError {
  code: string;
  message: string;
  details?: any;
}

// Auth Types
export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}
