// Core Types
export interface User {
  _id: string;
  email: string;
  role: 'admin' | 'user';
  name?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// Inquiry Types
export type InquiryStatus = 
  | 'new' 
  | 'contacted' 
  | 'interested' 
  | 'enrolled' 
  | 'not_interested' 
  | 'invalid';

export type Brand = 'institute' | 'school';

export type Course = 
  | 'jee' 
  | 'neet' 
  | 'foundation' 
  | 'cbse' 
  | 'ib' 
  | 'igcse';

export interface Inquiry {
  _id: string;
  name: string;
  phone: string;
  email?: string;
  brand: Brand;
  course: Course;
  status: InquiryStatus;
  message?: string;
  requestCallback?: boolean;
  preferredTime?: string;
  createdAt: string;
  updatedAt: string;
  createdBy?: string;
  updatedBy?: string;
}

export interface InquiryFormData {
  name: string;
  phone: string;
  email?: string;
  brand: Brand;
  course: Course;
  message?: string;
  requestCallback?: boolean;
  preferredTime?: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  totalCount: number;
  totalPages: number;
  currentPage: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface InquiriesResponse extends PaginatedResponse<Inquiry> {}

// Filter Types
export interface InquiryFilters {
  search?: string;
  status?: InquiryStatus | '';
  brand?: Brand | '';
  course?: Course | '';
  page: number;
  limit: number;
}

// Dashboard Types
export interface DashboardStats {
  totalInquiries: number;
  newInquiries: number;
  contactedInquiries: number;
  enrolledStudents: number;
  conversionRate: number;
  recentInquiries: Inquiry[];
}

// Component Props Types
export interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'quantum' | 'emerald';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  className?: string;
}

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

// Form Types
export interface FormFieldProps {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  error?: string;
  className?: string;
}

export interface SelectOption {
  value: string;
  label: string;
}

// Hook Types
export interface UseInquiryReturn {
  data: InquiriesResponse | undefined;
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
}

export interface UseAuthReturn {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  checkAuth: () => Promise<void>;
}

// Error Types
export interface ApiError {
  message: string;
  status?: number;
  code?: string;
}

// Theme Types
export type Theme = 'quantum' | 'emerald';

export interface ThemeConfig {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
  border: string;
}

// Animation Types
export interface AnimationConfig {
  duration: number;
  easing: string;
  delay?: number;
}

// SEO Types
export interface SEOProps {
  title: string;
  description: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article';
  keywords?: string[];
}

// Notification Types
export type NotificationType = 'success' | 'error' | 'warning' | 'info';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
}

// File Upload Types
export interface FileUploadProps {
  accept?: string;
  maxSize?: number;
  multiple?: boolean;
  onUpload: (files: File[]) => void;
  onError?: (error: string) => void;
}

export interface UploadProgress {
  file: File;
  progress: number;
  status: 'pending' | 'uploading' | 'success' | 'error';
  error?: string;
}

// Chart/Analytics Types
export interface ChartDataPoint {
  label: string;
  value: number;
  color?: string;
}

export interface TimeSeriesData {
  date: string;
  value: number;
}

// Environment Types
export interface EnvConfig {
  NODE_ENV: 'development' | 'production' | 'test';
  VITE_API_URL: string;
  VITE_APP_NAME: string;
  VITE_APP_VERSION: string;
}

// Utility Types
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>;
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};