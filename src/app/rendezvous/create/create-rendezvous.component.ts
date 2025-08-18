import {Component, inject, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RendezvousService } from '../rendezvous.service';
import {BaladeTypeEnum, RendezVous, StatusEnum} from '../models/rendezvous.model';
import {getAuth, User} from "firebase/auth";
import {onAuthStateChanged} from "@angular/fire/auth";
import {Router} from "@angular/router";

@Component({
    selector: 'app-rendezvous-create',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './create-rendezvous.component.html',
    styleUrl: './create-rendezvous.component.scss'
})
export class CreateRendezvousComponent implements OnInit{
    rdvForm: FormGroup;
    loading = false;
    successMessage = '';
    errorMessage = '';

    statusOptions = Object.values(StatusEnum).filter(k => isNaN(Number(k)));
    typeBaladeOptions = Object.values(BaladeTypeEnum).filter(k => isNaN(Number(k)));

    constructor(
        private fb: FormBuilder,
        private rdvService: RendezvousService,
        private router: Router
    ) {
        this.rdvForm = this.fb.group({
            titre: ['', Validators.required],
            description: [''],
            adresse: ['', Validators.required],
            lieu: this.fb.group({
                lat: [null, Validators.required],
                lng: [null, Validators.required]
            }),
            date: [null, Validators.required],
            heureRdv: ['', Validators.required],
            heureDepart: ['', Validators.required],
            typeBalade: [BaladeTypeEnum.CHILL, Validators.required],
            status: [StatusEnum.EN_ATTENTE, Validators.required],
            nbMotardMax: ['', Validators.required],
            participants: [[]]
        });
    }

    auth = getAuth();
    user: User | null = null;

    ngOnInit() {
        onAuthStateChanged(this.auth, (user) => {
            if (user) {
                this.user = user; // utilisateur connecté
                console.log('Utilisateur connecté:', user.uid);
            } else {
                console.log('User deconnecté');
                return;
            }
        });
    }
    async createRdv() {
        if (this.rdvForm.invalid) return;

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
                date: formValue.date,
                heureRdv: formValue.heureRdv,
                heureDepart: formValue.heureDepart,
                typeBalade: formValue.typeBalade,
                status: formValue.status,
                createurId: this.user?.uid,
                participants: formValue.participants || [],
                nbMotardMax: formValue.nbMotardMax,
                createdAt: new Date()
            };
            console.log(rdv)

            await this.rdvService.createRdv(rdv);

            this.successMessage = 'Rendez-vous créé avec succès ✅';
            this.rdvForm.reset();
        } catch (err) {
            console.error(err);
            this.errorMessage = 'Erreur lors de la création du rendez-vous ❌';
        } finally {
            this.loading = false;
        }
    }
}
