import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { AsyncPipe, NgIf } from '@angular/common';
import { SessionService } from '../../core/session';

@Component({
  selector: 'app-home-component',
  imports: [RouterLink, RouterOutlet, NgIf, AsyncPipe],
  templateUrl: './home-component.html',
  styleUrl: './home-component.css',
})
export class HomeComponent {

  

  

  private readonly sessions = inject(SessionService);

  readonly profile$ = this.sessions.profile$;

  
  constructor(private session: SessionService){
   }

   resetSession() {
    this.session.clear();
   }



}
