import { Component, inject } from '@angular/core';
import { SessionService } from '../../core/session';
import { AsyncPipe, NgIf } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-dashboard-component',
  imports: [RouterLink, RouterOutlet, NgIf, AsyncPipe],
  templateUrl: './dashboard-component.html',
  styleUrl: './dashboard-component.css',
})
export class DashboardComponent {

  session = inject(SessionService);
  profile$ = this.session.profile$;

}
