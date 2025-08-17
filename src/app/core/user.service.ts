import { Injectable, inject } from '@angular/core';
import { Firestore, doc, setDoc, docData } from '@angular/fire/firestore';
import { Auth } from '@angular/fire/auth';

@Injectable({ providedIn: 'root' })
export class UserService {
  private db = inject(Firestore);
  private auth = inject(Auth);

  ensureUserDoc(user: any) {
    if (!user) return;
    const ref = doc(this.db, `users/${user.uid}`);
    return setDoc(ref, {
      uid: user.uid,
      email: user.email ?? null,
      isPremium: false,
      createdAt: new Date().toISOString()
    }, { merge: true });
  }

  userDoc$(uid: string) {
    // @ts-ignore
    return docData(doc(this.db, `users/${uid}`));
  }
}
