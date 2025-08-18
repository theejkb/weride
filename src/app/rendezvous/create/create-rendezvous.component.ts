
import {Component, OnInit} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {RendezvousService} from '../../core/rendezvous.service';
import {BaladeTypeEnum, RendezVous, StatusEnum} from '../models/rendezvous.model';
import {User} from "firebase/auth";
import {AuthService} from "../../core/auth.service";
import { Router } from '@angular/router';

@Component({
    selector: 'app-rendezvous-create',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './create-rendezvous.component.html',
    styleUrl: './create-rendezvous.component.scss'
})
export class CreateRendezvousComponent implements OnInit {
    rdvForm: FormGroup;
    loading = false;
    successMessage = '';
    errorMessage = '';
    user: User | null = null;
    geocodingLoading = false;

    statusOptions = Object.values(StatusEnum).filter(k => isNaN(Number(k)));
    typeBaladeOptions = Object.values(BaladeTypeEnum).filter(k => isNaN(Number(k)));

    // Labels traduits pour un meilleur UX
    statusLabels: { [key: string]: string } = {
        'EN_ATTENTE': 'En attente',
        'CONFIRME': 'Confirmé',
        'ANNULE': 'Annulé'
    };

    typeBaladeLabels: { [key: string]: string } = {
        'CHILL': 'Balade tranquille',
        'SPORTIVE': 'Sportive',
        'TOURISTIQUE': 'Touristique',
        'TECHNIQUE': 'Technique',
        'DECOUVERTE': 'Découverte'
    };

    constructor(
        private fb: FormBuilder,
        private rdvService: RendezvousService,
        private authService: AuthService,
        private router: Router
    ) {
        this.rdvForm = this.fb.group({
            titre: ['', [Validators.required, Validators.minLength(3)]],
            description: [''],
            adresse: ['', [Validators.required]],
            lieu: this.fb.group({
                lat: [null, Validators.required],
                lng: [null, Validators.required]
            }),
            date: [null, Validators.required],
            heureRdv: ['', Validators.required],
            heureDepart: ['', Validators.required],
            typeBalade: [BaladeTypeEnum.CHILL, Validators.required],
            status: [StatusEnum.EN_ATTENTE, Validators.required],
            nbMotardMax: [8, [Validators.required, Validators.min(2), Validators.max(50)]],
            distanceKm: ['', [Validators.min(1)]],
            participants: [[]]
        });
    }

    ngOnInit() {
        this.authService.user$.subscribe(user => {
            if(user) {
                console.log('Utilisateur connecté:', user.uid);
                this.user = user;
            } else {
                console.log('Aucun utilisateur connecté');
            }
        });

        // Valeurs par défaut
        this.setDefaultValues();
    }

    private setDefaultValues(): void {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);

        this.rdvForm.patchValue({
            date: tomorrow.toISOString().split('T')[0],
            heureRdv: '09:00',
            heureDepart: '09:30',
            status: StatusEnum.EN_ATTENTE,
            typeBalade: BaladeTypeEnum.CHILL,
            nbMotardMax: 8
        });
    }

    async createRdv() {
        if (this.rdvForm.invalid) {
            this.markFormGroupTouched(this.rdvForm);
            this.errorMessage = 'Veuillez remplir tous les champs obligatoires';
            return;
        }

        this.loading = true;
        this.successMessage = '';
        this.errorMessage = '';

        try {
            const formValue = this.rdvForm.value;

            const rdv: RendezVous = {
                id: Date.now(),
                titre: formValue.titre,
                description: formValue.description,
                adresse: formValue.adresse,
                lieu: formValue.lieu,
                date: new Date(`${formValue.date}T${formValue.heureRdv}`),
                heureRdv: formValue.heureRdv,
                heureDepart: formValue.heureDepart,
                typeBalade: formValue.typeBalade,
                status: formValue.status,
                createurId: this.user?.uid,
                participants: formValue.participants || [],
                nbMotardMax: formValue.nbMotardMax,
                distanceKm: formValue.distanceKm,
                createdAt: new Date()
            };

            await this.rdvService.createRdv(rdv);

            this.successMessage = 'Rendez-vous créé avec succès ! 🏍️';

            // Redirection après 2 secondes
            setTimeout(() => {
                this.router.navigate(['/rdv']);
            }, 2000);

        } catch (err) {
            console.error(err);
            this.errorMessage = 'Erreur lors de la création du rendez-vous ❌';
        } finally {
            this.loading = false;
        }
    }

    private markFormGroupTouched(formGroup: FormGroup): void {
        Object.keys(formGroup.controls).forEach(key => {
            const control = formGroup.get(key);
            if (control instanceof FormGroup) {
                this.markFormGroupTouched(control);
            } else {
                control?.markAsTouched();
            }
        });
    }

    // Méthodes utilitaires pour le template
    isFieldInvalid(fieldName: string): boolean {
        const field = this.rdvForm.get(fieldName);
        return !!(field && field.invalid && field.touched);
    }

    getFieldError(fieldName: string): string {
        const field = this.rdvForm.get(fieldName);
        if (field?.errors && field.touched) {
            if (field.errors['required']) return 'Ce champ est requis';
            if (field.errors['minlength']) return `Minimum ${field.errors['minlength'].requiredLength} caractères`;
            if (field.errors['min']) return `Valeur minimum: ${field.errors['min'].min}`;
            if (field.errors['max']) return `Valeur maximum: ${field.errors['max'].max}`;
        }
        return '';
    }

    goBack(): void {
        this.router.navigate(['/rdv']);
    }
}