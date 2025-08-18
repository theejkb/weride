import { Injectable } from '@angular/core';
import {
    signInWithEmailAndPassword,
    GoogleAuthProvider,
    signInWithPopup,
    createUserWithEmailAndPassword,
    getAuth,
    onAuthStateChanged,
    User
} from 'firebase/auth';
import { app } from './firebase.config';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private auth = getAuth(app);

    private _user$ = new BehaviorSubject<User | null>(null);
    public user$: Observable<User | null> = this._user$.asObservable();

    constructor() {
        onAuthStateChanged(this.auth, user => {
            this._user$.next(user);
            console.log(this.user$.pipe())
        });
    }

    get user(): User | null {
        return this._user$.value || null;
    }

    async getUser(): Promise<User | null> {
        if (this.user) return this.user;

        return new Promise(resolve => {
            const sub = this.user$.subscribe(user => {
                if(user) {
                    resolve(user);
                    sub.unsubscribe();
                }
            });
        });
    }

    loginWithEmail(email: string, password: string) {
        return signInWithEmailAndPassword(this.auth, email, password);
    }

    signup(email: string, password: string) {
        return createUserWithEmailAndPassword(this.auth, email, password);
    }

    loginWithGoogle() {
        const provider = new GoogleAuthProvider();
        return signInWithPopup(this.auth, provider);
    }

    logout() {
        return this.auth.signOut();
    }
}
