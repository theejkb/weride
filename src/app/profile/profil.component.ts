import {Component, ElementRef, inject, OnInit, ViewChild} from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from "@angular/forms";
import {RouterModule} from "@angular/router";
import { collection, query, where, getDocs, Firestore, setDoc, doc, getDoc } from '@angular/fire/firestore';
import { UserProfile } from "./user-profile.model";
import {User} from "firebase/auth";
import {AuthService} from "../core/auth.service";
import {getDownloadURL, getStorage, ref, uploadBytes} from "@angular/fire/storage";

@Component({
    selector: 'app-profil',
    standalone: true,
    imports: [CommonModule, FormsModule, RouterModule, ReactiveFormsModule],
    templateUrl: './profil.component.html',
    styleUrl: './profil.component.scss'
})
export class ProfilComponent implements OnInit {
    @ViewChild('avatarUpload') avatarUploadRef!: ElementRef<HTMLInputElement>;

    profileForm: FormGroup = this.fb.group({
        pseudo: [''],
        email: [{ value: '', disabled: true }],
        bio: [''],
        instagram: [''],
        tiktok: [''],
    });
    userProfile: UserProfile = {} as UserProfile;
    successMessage = false;
    sortiesCreees = 0;
    sortiesRejointes = 0;
    totalKm = 0;
    storage = getStorage();

    constructor(private fb: FormBuilder, private firestore: Firestore) {}

    private authService = inject(AuthService);
    user: User | null = null;

    ngOnInit() {
        this.authService.user$.subscribe(user => {
            if(user) {
                console.log('Utilisateur connecté:', user);
                this.user = user;
                this.initForm(user).then();
            } else {
                console.log('Aucun utilisateur connecté');
            }
        });
    }

    async initForm(user: User) {
        const userRef = doc(this.firestore, 'profil', user.uid);
        const snap = await getDoc(userRef);

        if (!snap.exists()) {
            // Crée le document avec des valeurs par défaut
            const newProfile: UserProfile = {
                uid: user.uid,
                email: user.email || '',
                pseudo: '',
                bio: '',
                instagram: '',
                tiktok: '',
                createdAt: new Date(),
                moto: '',
                ville: '',
                photoURL: ''
            };
            await setDoc(userRef, newProfile);
            this.userProfile = newProfile;
        } else {
            this.userProfile = snap.data() as UserProfile;
        }

        // Patch le formulaire avec les valeurs
        this.profileForm.patchValue({
            pseudo: this.userProfile.pseudo || '',
            email: this.userProfile.email || user.email,
            bio: this.userProfile.bio || '',
            instagram: this.userProfile.instagram || '',
            tiktok: this.userProfile.tiktok || ''
        });

        await this.loadUserStats(user.uid);
    }

    async saveProfile() {
        const userRef = doc(this.firestore, 'profil', this.userProfile.uid);

        const updatedProfile: UserProfile = {
            ...this.userProfile,
            ...this.profileForm.getRawValue(),
            updatedAt: new Date()
        };
        console.log(updatedProfile)

        await setDoc(userRef, updatedProfile, { merge: true });

        this.successMessage = true;
        setTimeout(() => this.successMessage = false, 3000);
    }

    async loadUserStats(uid: string) {
        const rdvCollection = collection(this.firestore, 'rdv');

        // RDV créés
        const qCreated = query(rdvCollection, where('createurId', '==', uid));
        const createdSnap = await getDocs(qCreated);
        const sortiesCreees = createdSnap.size;

        // RDV rejoints
        const qJoined = query(rdvCollection, where('participants', 'array-contains', uid));
        const joinedSnap = await getDocs(qJoined);
        const sortiesRejointes = joinedSnap.size;

        // Total km
        let totalKm = 0;

        // Ajout des distances des RDV créés
        createdSnap.forEach(docSnap => {
            const data = docSnap.data() as any;
            if (data.distanceKm != null) {
                const km = Number(data.distanceKm);
                if (!isNaN(km)) totalKm += km;
            }
        });

        // Ajout des distances des RDV rejoints
        joinedSnap.forEach(docSnap => {
            const data = docSnap.data() as any;
            if (data.distanceKm != null) {
                const km = Number(data.distanceKm);
                if (!isNaN(km)) totalKm += km;
            }
        });

        this.sortiesCreees = sortiesCreees;
        this.sortiesRejointes = sortiesRejointes;
        this.totalKm = totalKm;
    }

    async onFileSelected(event: Event) {
        const input = event.target as HTMLInputElement;
        if (!input.files || input.files.length === 0) return;

        const file = input.files[0];
        if (!file.type.startsWith('image/')) return;

        // Upload vers Firebase Storage
        const storageRef = ref(this.storage, `avatars/${this.user?.uid}`);
        await uploadBytes(storageRef, file);

        // Récupère l'URL publique
        const photoURL = await getDownloadURL(storageRef);

        // Met à jour le profil
        this.userProfile.photoURL = photoURL;
        this.profileForm.patchValue({}); // Optionnel si tu veux trigger le form

        const userRef = doc(this.firestore, 'profil', this.userProfile.uid);
        await setDoc(userRef, { photoURL }, { merge: true });
    }

    onAvatarClick() {
        this.avatarUploadRef.nativeElement.click();
    }
}
