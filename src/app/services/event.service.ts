import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import { API_ENDPOINTS } from '../core/config/endpoints';
import { Event, RegistrationRequest, ApiResponse } from '../interfaces/event.interface';

@Injectable({
  providedIn: 'root'
})
export class EventService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  getEvents(): Observable<Event[]> {
    return this.http.get<ApiResponse<Event[]>>(`${this.apiUrl}${API_ENDPOINTS.EVENTS.LIST}`)
      .pipe(map(res => res.data));
  }

  getEventById(id: number): Observable<Event> {
    return this.http.get<ApiResponse<Event>>(`${this.apiUrl}${API_ENDPOINTS.EVENTS.DETAIL(id)}`)
      .pipe(map(res => res.data));
  }

  createEvent(event: Partial<Event>): Observable<Event> {
    return this.http.post<ApiResponse<Event>>(`${this.apiUrl}${API_ENDPOINTS.EVENTS.CREATE}`, event)
      .pipe(map(res => res.data));
  }

  registerToEvent(id: number, request: RegistrationRequest): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.apiUrl}${API_ENDPOINTS.EVENTS.REGISTER(id)}`, request);
  }
}
