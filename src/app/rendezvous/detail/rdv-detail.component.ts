import { Component, OnInit } from '@angular/core';
import {ActivatedRoute, RouterLink} from '@angular/router';
import { Firestore, doc, getDoc } from '@angular/fire/firestore';
import { RendezVous } from "../models/rendezvous.model";
import { Utils } from "../../shared/utils";
import {CommonModule} from "@angular/common";
import {RendezvousService} from "../rendezvous.service";

@Component({
    selector: 'app-rdv-detail',
    standalone: true,
    imports: [CommonModule, RouterLink],
    styleUrl: 'rdv-detail.component.scss',
    template: `
    <ng-container *ngIf="rdv as r; else noRdv">
        <button routerLink="/rdv">Retour</button>
      <div class="rdv-card">
        <div class="rdv-header">
          <div>
            <div class="title">{{ r.adresse }}</div>
            <div class="rdv-date">{{ utils.formatDate(r.date) }}</div>
          </div>
          <div class="rdv-status" [ngClass]="utils.getStatusClass(r.status)">
            {{ utils.getStatusLabel(r.status) }}
          </div>
        </div>

        <div class="rdv-body">
          <div class="body-left">
            <div class="rdv-location">{{ r.adresse }}</div>
            <div class="rdv-destination">→ {{ r.titre }}</div>
            <div class="rdv-description" *ngIf="r.description">{{ r.description }}</div>
          </div>
          <div class="body-right">
            <span>RDV {{ r.heureRdv }}</span>
            <span>Départ {{ r.heureDepart }}</span>
          </div>
        </div>

        <div class="rdv-participants">
          <div class="participants-count">
            {{ r.participants.length }} motard{{ r.participants.length > 1 ? 's' : '' }} / {{ r.nbMotardMax }}
          </div>
        </div>
      </div>
    </ng-container>

    <ng-template #noRdv>
      <p>RDV non trouvé</p>
    </ng-template>
  `
})
export class RdvDetailComponent implements OnInit {
    rdv: RendezVous | undefined = undefined;
    utils = new Utils();

    constructor(private route: ActivatedRoute, private rdvService: RendezvousService) {}

    async ngOnInit() {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.rdvService.getRdvById(id).pipe().subscribe({
                next: (rdv) => {this.rdv = rdv}
            })
        }
    }
}
