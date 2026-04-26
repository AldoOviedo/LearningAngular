import { Component, inject } from '@angular/core';
import { Form, FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import { Router } from '@angular/router';
import { SessionService } from '../../core/session';
import { UserProfile } from '../../core/session.modal';

@Component({
  selector: 'app-profile-component',
  imports: [ReactiveFormsModule],
  templateUrl: './profile-component.html',
  styleUrls: ['./profile-component.css'],
})
export class ProfileComponent {
 session = inject(SessionService);
  private readonly router = inject(Router);

  readonly profile$ = this.session.profile$;

   usableProfile: UserProfile | null = this.session.getProfile();

  form = new FormGroup({
    firstName: new FormControl<string>(''),
    lastName: new FormControl<string>(''),
    age: new FormControl<number | null>(null),
  });

  save(): void {
    const v = this.form.value;

    const profile: UserProfile = {
      firstName: v.firstName ?? '',
      lastName: v.lastName ?? '',
      age: Number(v.age ?? 0),
    };

    this.session.setProfile(profile);
    console.log('Saved profile--', profile);
    this.usableProfile = profile;

    // optional navigation
    // this.router.navigateByUrl('/dashboard');
  }



  showData() {
    console.log(this.usableProfile);
  }

}
