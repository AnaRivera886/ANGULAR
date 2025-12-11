import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = new Router();

  const token = localStorage.getItem('token');

  if (!token) {
    router.navigateByUrl('/login');
    return false;
  }

  return true;
};
