import { Component, OnInit, OnDestroy } from '@angular/core';
import {Router, RouterModule} from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import {RendezVous, StatusEnum} from "./models/rendezvous.model";
import {RendezvousService} from "../core/rendezvous.service";
import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";
import {Utils} from "../shared/utils";
import {MapComponent} from "../map/map.component";

@Component({
  selector: 'app-rendezvous-list',
  standalone: true,
    imports: [CommonModule, FormsModule, RouterModule, MapComponent],
  templateUrl: './rendezvous-list.component.html',
  styleUrl: './rendezvous-list.component.scss'
})
export class RendezvousListComponent implements OnInit, OnDestroy {
  rdvList: RendezVous[] = [];
  filteredRdvList: RendezVous[] = [];
  selectedRdv: RendezVous | null = null;
  currentFilter: string = 'all';
  loading: boolean = true;
  tooltipData: { time?: string; location?: string } | null = null;
  utils = new Utils();

  private destroy$ = new Subject<void>();

  // Enum pour le template
  StatusEnum = StatusEnum;

  constructor(
      private rdvService: RendezvousService,
      private router: Router
  ) {}

  ngOnInit(): void {
    this.loadRdv();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadRdv(): void {
    this.rdvService.getAllRdv()
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (rdvList) => {
            console.log(rdvList)
            this.rdvList = rdvList.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
            this.applyFilter(this.currentFilter);
            this.loading = false;
          },
          error: (error) => {
            console.error('Erreur lors du chargement des RDV:', error);
            this.loading = false;
          }
        });
  }

  applyFilter(filter: string): void {
    this.currentFilter = filter;

    switch (filter) {
      case 'confirmed':
        this.filteredRdvList = this.rdvList.filter(rdv => rdv.status === StatusEnum.CONFIRME);
        break;
      case 'pending':
        this.filteredRdvList = this.rdvList.filter(rdv => rdv.status === StatusEnum.EN_ATTENTE);
        break;
      case 'today':
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        this.filteredRdvList = this.rdvList.filter(rdv => {
          const rdvDate = new Date(rdv.date);
          rdvDate.setHours(0, 0, 0, 0);
          return rdvDate.getTime() === today.getTime();
        });
        break;
      default:
        this.filteredRdvList = [...this.rdvList];
    }
  }

  selectRdv(rdv: RendezVous): void {
    this.selectedRdv = rdv;
    this.router.navigate(['/rdv/' + this.selectedRdv.id])
  }

  createNewRdv(): void {
    this.router.navigate(['/rdv/create']);
  }

  getParticipantInitials(participant: string): string {
    return participant.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  }

  onMapPinClick(rdv: RendezVous): void {
    this.selectRdv(rdv);
  }

  showTooltip(event: MouseEvent, rdv: any) {
    this.tooltipData = {
      time: new Date(rdv.date).toLocaleString(),
      location: rdv.location
    };
  }

  hideTooltip() {
    this.tooltipData = null;
  }
}