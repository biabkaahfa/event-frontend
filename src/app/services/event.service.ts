import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import { API_ENDPOINTS } from '../core/config/endpoints';
import { Event, RegistrationRequest, ApiResponse, PaginatedResponse } from '../interfaces/event.interface';

@Injectable({
  providedIn: 'root'
})
export class EventService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  getEvents(page: number = 1): Observable<{ data: Event[], pagination: PaginatedResponse<any> }> {
    return this.http.get<ApiResponse<PaginatedResponse<any>>>(`${this.apiUrl}${API_ENDPOINTS.EVENTS.LIST}?page=${page}`)
      .pipe(
        map(res => {
          const events = res.data.data || [];
          return {
            data: events.map((e: any) => this.mapEvent(e)),
            pagination: res.data
          };
        })
      );
  }

  getEventById(id: number): Observable<Event> {
    return this.http.get<ApiResponse<any>>(`${this.apiUrl}${API_ENDPOINTS.EVENTS.DETAIL(id)}`)
      .pipe(map(res => this.mapEvent(res.data)));
  }

  createEvent(event: Partial<Event>): Observable<Event> {
    return this.http.post<ApiResponse<any>>(`${this.apiUrl}${API_ENDPOINTS.EVENTS.CREATE}`, event)
      .pipe(map(res => this.mapEvent(res.data)));
  }

  registerToEvent(id: number, request: RegistrationRequest): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.apiUrl}${API_ENDPOINTS.EVENTS.REGISTER(id)}`, request);
  }

  private mapEvent(data: any): Event {
    const registeredCount = data.registrations_count ?? (Array.isArray(data.registrations) ? data.registrations.length : 0);
    const remainingSpots = data.remaining_capacity ?? (data.capacity - registeredCount);

    return {
      id: data.id,
      title: data.title,
      description: data.description,
      date: data.date,
      location: data.location,
      capacity: data.capacity,
      registeredCount: registeredCount,
      remainingSpots: remainingSpots,
      imageUrl: data.image_url || data.imageUrl,
      createdAt: data.created_at || data.createdAt,
      updatedAt: data.updated_at || data.updatedAt
    };
  }
}
