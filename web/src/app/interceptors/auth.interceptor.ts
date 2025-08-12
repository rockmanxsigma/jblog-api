import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

export const AuthInterceptor: HttpInterceptorFn = (request, next) => {
  const authService = inject(AuthService);
  
  // Ajouter le token d'authentification si disponible
  const token = authService.getAuthToken();
  
  if (token) {
    request = request.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  return next(request).pipe(
    catchError((error: HttpErrorResponse) => {
      // Gérer les erreurs d'authentification
      if (error.status === 401) {
        // Token expiré ou invalide
        authService.logout();
        // Rediriger vers la page de connexion si nécessaire
        // inject(Router).navigate(['/login']);
      }
      
      return throwError(() => error);
    })
  );
};
