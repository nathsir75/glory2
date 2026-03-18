// core/models/api-response.model.ts
// Typed wrapper matching the backend { success, data, error } envelope.

export interface ApiResponse<T> {
  success: boolean;
  data:    T;
  error?:  string;
}

export interface ApiListResponse<T> extends ApiResponse<T[]> {}
