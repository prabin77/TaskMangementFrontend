import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class AuthService {
    private baseUrl = 'http://localhost:8080/api/auth';

    constructor(private http: HttpClient) {}

    register(user: any) {
        return this.http.post(`${this.baseUrl}/register`, user, {
            responseType: 'text' as const
        });
    }

    login(email: string, password: string) {
        return this.http.post(`${this.baseUrl}/login`, { email, password }, {
            responseType: 'text' as const
        });
    }

    logout() {
        localStorage.removeItem('token');
    }

    getToken(): string | null {
        return localStorage.getItem('token');
    }

    isLoggedIn(): boolean {
        return !!this.getToken();
    }
}
