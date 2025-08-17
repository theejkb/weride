import { Injectable, inject } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';
import {AuthService} from "./auth.service";

@Injectable({
    providedIn: 'root'
})
export class AuthGuard implements CanActivate {
    private authService = inject(AuthService);
    private router = inject(Router);

    canActivate(): Observable<boolean> {
        console.log(this.authService.user$)
        return this.authService.user$.pipe(
            map(user => {
                if (user) {
                    return true; // connecté, accès autorisé
                } else {
                    this.router.navigate(['/login']); // non connecté, redirection
                    return false;
                }
            })
        );
    }
}
