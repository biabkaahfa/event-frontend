import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { EventService } from '../../../services/event.service';

@Component({
  selector: 'app-event-create',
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
    MatDatepickerModule,
    MatNativeDateModule,
    MatSnackBarModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './event-create.html',
  styleUrl: './event-create.scss'
})
export class EventCreateComponent {
  private fb = inject(FormBuilder);
  private eventService = inject(EventService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  submitting = signal(false);
  imagePreview = signal<string | null>(null);

  eventForm = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(5)]],
    description: ['', [Validators.required, Validators.minLength(20)]],
    date: [null as any, Validators.required],
    location: ['', Validators.required],
    capacity: [10, [Validators.required, Validators.min(1)]],
    imageUrl: ['']
  });

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = reader.result as string;
        this.imagePreview.set(base64);
        this.eventForm.patchValue({ imageUrl: base64 });
      };
      reader.readAsDataURL(file);
    }
  }

  removeImage(): void {
    this.imagePreview.set(null);
    this.eventForm.patchValue({ imageUrl: '' });
  }

  onSubmit(): void {
    if (this.eventForm.valid) {
      this.submitting.set(true);
      const formValue = this.eventForm.value;
      const newEvent = {
        title: formValue.title,
        description: formValue.description,
        date: formValue.date,
        location: formValue.location,
        capacity: formValue.capacity,
        image_url: formValue.imageUrl,
        registered_count: 0,
        remaining_spots: formValue.capacity
      } as any;

      this.eventService.createEvent(newEvent).subscribe({
        next: () => {
          this.snackBar.open('Événement créé avec succès !', 'Fermer', { 
            duration: 3000, 
            panelClass: ['success-snackbar'] 
          });
          this.router.navigate(['/event']);
        },
        error: () => {
          this.snackBar.open('Erreur lors de la création de l\'événement.', 'Fermer', { 
            duration: 3000, 
            panelClass: ['error-snackbar'] 
          });
          this.submitting.set(false);
        }
      });
    }
  }
}
