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
  status: string | number;
}
