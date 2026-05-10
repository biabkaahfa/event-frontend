import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatBadgeModule } from '@angular/material/badge';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { EventService } from '../../../services/event.service';
import { ApiResponse, Event, PaginatedResponse } from '../../../interfaces/event.interface';

@Component({
  selector: 'app-event-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatInputModule,
    MatIconModule,
    MatBadgeModule,
    MatChipsModule,
    MatFormFieldModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './event-list.html',
  styleUrl: './event-list.scss'
})
export class EventListComponent implements OnInit {
  private eventService = inject(EventService);
  
  events = signal<Event[]>([]);
  pagination = signal<PaginatedResponse<any> | null>(null);
  currentPage = signal<number>(1);
  searchQuery = signal<string>('');
  loading = signal<boolean>(true);

  filteredEvents = computed(() => {
    const query = this.searchQuery().toLowerCase();
    return this.events().filter(event => 
      event.title.toLowerCase().includes(query) || 
      event.description.toLowerCase().includes(query) ||
      event.location.toLowerCase().includes(query)
    );
  });

  ngOnInit(): void {
    this.loadEvents();
  }

  loadEvents(page: number = 1): void {
    this.loading.set(true);
    this.eventService.getEvents(page).subscribe({
      next: (response) => {
        this.events.set(response.data);
        this.pagination.set(response.pagination);
        this.currentPage.set(page);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      }
    });
  }

  onPageChange(page: number): void {
    if (page >= 1 && this.pagination() && page <= this.pagination()!.last_page) {
      this.loadEvents(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
}
