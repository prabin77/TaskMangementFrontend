import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

export const jwtInterceptor: HttpInterceptorFn = (request, next) => {
    // Step 1 — get token
    const authService = inject(AuthService);
    const token = authService.getToken();

    // Step 2 — no token? pass request as is
    if (!token) {
        return next(request);
    }

    // Step 3 — clone request and add header
    const cloned = request.clone({
        headers: request.headers.set('Authorization', `Bearer ${token}`)
    });

    // Step 4 — pass modified request forward
    return next(cloned);
};
