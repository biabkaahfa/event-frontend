import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { EventService } from '../../../services/event.service';
import { Event } from '../../../interfaces/event.interface';

@Component({
  selector: 'app-event-detail',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    MatCardModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatSnackBarModule
  ],
  templateUrl: './event-detail.html',
  styleUrl: './event-detail.scss'
})
export class EventDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private eventService = inject(EventService);
  private fb = inject(FormBuilder);
  private snackBar = inject(MatSnackBar);

  event = signal<Event | null>(null);
  loading = signal(true);
  submitting = signal(false);
  id!: number;

  isFull = computed(() => {
    const e = this.event();
    return e ? e.registeredCount >= e.capacity : false;
  });

  registrationForm = this.fb.group({
    firstName: ['', [Validators.required, Validators.minLength(2)]],
    lastName: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]]
  });

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    if (this.id) {
      this.loadEvent(this.id);
    }
  }

  loadEvent(id: number): void {
    this.loading.set(true);
    this.eventService.getEventById(id).subscribe({
      next: (data) => {
        this.event.set(data);
        this.loading.set(false);
        if (data && data.remainingSpots === 0) {
          this.registrationForm.disable();
        }
      },
      error: () => {
        this.snackBar.open('Impossible de charger les détails de l\'événement.', 'Fermer', { 
          duration: 5000,
          panelClass: ['error-snackbar'] 
        });
        this.loading.set(false);
      }
    });
  }

  onSubmit(): void {
    if (this.registrationForm.valid && this.event()) {
      this.submitting.set(true);
      const formValue = this.registrationForm.value;
      const request = {
        first_name: formValue.firstName,
        last_name: formValue.lastName,
        email: formValue.email
      };

      this.eventService.registerToEvent(this.id, request as any).subscribe({
        next: (response) => {
          this.snackBar.open(response.message || 'Votre inscription a été enregistrée !', 'Fermer', { 
            duration: 4000, 
            panelClass: ['success-snackbar'] 
          });
          this.submitting.set(false);
          this.registrationForm.reset();
          this.loadEvent(this.id);
        },
        error: () => {
          this.snackBar.open('Une erreur est survenue lors de l\'inscription.', 'Fermer', { 
            duration: 4000, 
            panelClass: ['error-snackbar'] 
          });
          this.submitting.set(false);
        }
      });
    }
  }
}
