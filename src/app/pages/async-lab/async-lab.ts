import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { interval, Observable, Subject, timer, of } from 'rxjs';
import { map, take, takeUntil, delay } from 'rxjs/operators';
import { FormsModule } from '@angular/forms';
import { SessionService } from '../../core/session';
import { UserProfile } from '../../core/session.modal';

/**
 * ASYNC LAB COMPONENT
 * 
 * This component teaches async concepts visually.
 * It demonstrates:
 * 1. What observables are
 * 2. How async works vs sync
 * 3. Real-world patterns you'll use in Angular
 */

@Component({
  selector: 'app-async-lab',
  imports: [FormsModule],
  templateUrl: './async-lab.html',
  styleUrl: './async-lab.css',
})
export class AsyncLab {
  session = inject(SessionService);
  User: UserProfile | null = this.session.getProfile();
  newName: any 

   B = 0;
   A = 0;
   result = 0;

   add() {
      this.result = Number(this.A) + this.B;
      return this.result;
    }

    addToUserFN(User: any) {return this.newName = User.firstName += "yooo"}

     // ==========================================
  // DEMO 1: Basic Counter Observable
  // ==========================================
  
  /**
   * This is an Observable that emits numbers every second (0, 1, 2, 3...)
   * Think of it like a stream of water - data flows through over time
   * 
   * The $ at the end is a naming convention meaning "this is an Observable"
   */

    counter$: Observable<number> = interval(1000).pipe(take(10));

  // This will hold the current counter value
  currentCount: number = 0;
  
  // Track if we're currently subscribed to the counter
  isCounterRunning: boolean = false;

  
  // ==========================================
  // DEMO 2: Simulated Data Fetch
  // ==========================================
  
  /**
   * This simulates fetching data from a server (like an API call)
   * In real apps, you'd use HttpClient, but the pattern is the same!
   */
  userData$: Observable<any> | null = null;

  // Loading state - shows spinner whlle waiting
  isLoading: boolean = false;

  // Store the fethed user data
  fetchedUser: any = null;

   // ==========================================
  // DEMO 3: Multiple Events Stream
  // ==========================================
  
  /**
   * This shows how observables can emit multiple values over time
   * Like user clicks, mouse movements, or real-time updates
   */
    events$: Observable<string> = new Observable(observer => {
    const messages = [
      'User logged in',
      'Profile loaded',
      'Settings updated',
      'Notification received',
      'Data synced'
    ];
    
    // Emit each message with a delay
    messages.forEach((msg, index) => {
      setTimeout(() => {
        observer.next(msg); // Send the message
      }, (index + 1) * 1500); // 1.5 seconds apart
    });
    
    // Complete the observable after all messages
    setTimeout(() => {
      observer.complete();
    }, messages.length * 1500 + 500);
  });

  eventLog: string[] = [];
  isEventRunning: boolean = false;

   // ==========================================
  // DEMO 4: Async Pipe vs Manual Subscription
  // ==========================================
  
  /**
   * The async pipe is Angular's BEST PRACTICE for handling observables
   * It automatically subscribes AND unsubscribes (prevents memory leaks!)
   */
  asyncPipeDemo$: Observable<number> = interval(1000).pipe(
    map(n => n * 10) // Mulitply each number by 10
  );

  manualSubNumber: number = 0;

   // ==========================================
  // Cleanup Tool
  // ==========================================
  
  /**
   * Subject is like an Observable you can manually control
   * We use this to unsubscribe from all observables when component is destroyed
   * This prevents memory leaks!
   */
  private destroy$ = new Subject<void>();

  
  // ==========================================
  // LIFECYCLE HOOKS
  // ==========================================

  ngOnInIt() {
    console.log('Async lab ready, learning about async programming');
  }

  /**
   * This runs when the component is destroyed (user navigates away)
   * CRITICAL: We must unsubscribe from observables to prevent memory leaks!
   */
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  


}
