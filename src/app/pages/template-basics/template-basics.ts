import { Component, inject } from '@angular/core';
import { SessionService } from '../../core/session';
import { UserProfile } from '../../core/session.modal';
import { NgModel, ɵInternalFormsSharedModule } from '@angular/forms';

@Component({
  selector: 'app-template-basics',
  imports: [ɵInternalFormsSharedModule],
  templateUrl: './template-basics.html',
  styleUrl: './template-basics.css',
})
export class TemplateBasics {

  session = inject(SessionService);

  profile = this.session.getProfile();

  suggestedFirstName = 'Ada';

  clicks = 0;

  model: UserProfile = {
    firstName: '',
    lastName: '',
    age: 0,
  }

  lastSubmitted: UserProfile | null = null;

   get fullName(): string {
    const first = this.model.firstName.trim();
    const last = this.model.lastName.trim();
    const name = [first, last].filter(Boolean).join(' ');
    return name || '(no name yet)';
  }

   increment(): void {
    this.clicks++;
  }

  applySuggested(): void {
    this.model.firstName = this.suggestedFirstName;
  }

  submit(): void {
    // copy to avoid future edits changing the submitted snapshot
    this.lastSubmitted = { ...this.model };
  }

  reset(): void {
    this.model = { firstName: '', lastName: '', age: 0 };
    this.lastSubmitted = null;
    this.clicks = 0;
  }


}
