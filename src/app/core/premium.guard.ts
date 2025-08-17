import { Injectable, inject } from '@angular/core';
import { CanActivate } from '@angular/router';
import { AuthService } from './auth.service';
import { UserService } from './user.service';
import { switchMap, map } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class PremiumGuard implements CanActivate {
  private auth = inject(AuthService);
  private users = inject(UserService);

  canActivate() {
    return this.auth.user$.pipe(
      switchMap(u => this.users.userDoc$(u!.uid)),
      map((doc: any) => doc?.isPremium === true)
    );
  }
}
