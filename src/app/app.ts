import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { supabase } from './supabase.client';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('my-app');

  protected async saveBooking(bookingData: Record<string, unknown>): Promise<void> {
    const { error } = await supabase.from('appointments').insert([bookingData]);

    if (!error) return;

    if (error.code === '23P01') {
      alert('Sorry, this time slot was just booked. Please pick another time.');
    } else {
      console.error('Booking error:', error.message);
    }
  }
}
