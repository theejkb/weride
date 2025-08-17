import { Injectable, inject } from '@angular/core';
import { Messaging, getToken, onMessage } from '@angular/fire/messaging';

@Injectable({ providedIn: 'root' })
export class NotificationsService {
  private messaging = inject(Messaging);

  async requestPermissionAndToken(): Promise<string | null> {
    try {
      const token = await getToken(this.messaging);
      return token ?? null;
    } catch (e) {
      console.warn('Notifications permission denied or error', e);
      return null;
    }
  }

  listen(cb: (payload: any) => void) { onMessage(this.messaging, cb); }
}
