import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { getAuth } from 'firebase/auth';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);
  const user = getAuth().currentUser;
  if (user) return true;
  router.navigate(['/login']);
  return false;
};