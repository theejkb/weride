import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MapComponent } from '../map/map.component';
import { RendezVousService } from './rendezvous.service';
import { RendezVous } from './models/rendezvous.model';

@Component({
  selector: 'app-rendezvous-list',
  templateUrl: './rendezvous-list.component.html',
  standalone: true,
  imports: [CommonModule, RouterModule, MapComponent],
})
export class RendezVousListComponent implements OnInit {
  rendezvous: RendezVous[] = [];
  lieux: { lat: number; lng: number }[] = [];

  constructor(private rdvService: RendezVousService) {}

  ngOnInit() {
    this.rdvService.getAll().subscribe((data: RendezVous[]) => {
      this.rendezvous = data;

      this.lieux = this.rendezvous.map(r => r.lieu).filter((p): p is { lat: number; lng: number } => !!p);
    });
  }

  trackById(index: number, item: RendezVous) {
    return item.id;
  }
}
