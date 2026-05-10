export interface Event {
  id: number;
  title: string;
  description: string;
  date: string;
  location: string;
  capacity: number;
  registeredCount: number; // nombre d'inscrits
  remainingSpots: number;  // places restantes
  imageUrl?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface RegistrationRequest {
  firstName: string;
  lastName: string;
  email: string;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  status_code: number; 
}

export interface PaginatedResponse<T> {
  current_page: number;
  data: T[];
  first_page_url: string;
  from: number;
  last_page: number;
  last_page_url: string;
  next_page_url: string | null;
  path: string;
  per_page: number;
  prev_page_url: string | null;
  to: number;
  total: number;
}
