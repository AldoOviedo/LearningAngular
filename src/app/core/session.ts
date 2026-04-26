import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { UserProfile } from './session.modal';

@Injectable({
  providedIn: 'root',
})
export class SessionService {

  private _profile$ = new BehaviorSubject<UserProfile | null>(null);

  //expose as observable for component 
  profile$ = this._profile$.asObservable();

  getProfile(): UserProfile | null {
    return this._profile$.value;
  }

  setProfile(profile: UserProfile) {
    this._profile$.next(profile);
  }

  clear() {
    this._profile$.next(null);
  }
}


