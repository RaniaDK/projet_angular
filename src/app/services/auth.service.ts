import { Injectable, signal } from '@angular/core';
import {
  getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged
} from 'firebase/auth';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private auth = getAuth();
  readonly currentUser = signal<any>(null);
  readonly isLoggedIn = signal(false);

  constructor(private router: Router) {
    onAuthStateChanged(this.auth, user => {
      this.currentUser.set(user);
      this.isLoggedIn.set(!!user);
    });
  }

  async login(email: string, password: string): Promise<void> {
    await signInWithEmailAndPassword(this.auth, email, password);
    this.router.navigate(['/vaccins']);
  }

  async logout(): Promise<void> {
    await signOut(this.auth);
    this.router.navigate(['/login']);
  }
}