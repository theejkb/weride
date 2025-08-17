import { Component, Input, AfterViewInit, ElementRef, ViewChild, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-map',
  template: `<div #mapContainer style="height: 300px;"></div>`,
  standalone: true,
  imports: [CommonModule],
})
export class MapComponent implements AfterViewInit {
  @Input() points: { lat: number; lng: number }[] = [];
  @ViewChild('mapContainer', { static: true }) mapContainer!: ElementRef<HTMLDivElement>;
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  async ngAfterViewInit() {
    if (!this.isBrowser) return;

    const L = await import('leaflet');

    const map = L.map(this.mapContainer.nativeElement);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    // Récupérer la position de l'utilisateur
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(position => {
        const userLatLng = L.latLng(position.coords.latitude, position.coords.longitude);

        // Ajouter un cercle de 50 km autour de la position
        const circle = L.circle(userLatLng, { radius: 50000 });
        circle.addTo(map);

        // Ajuster la carte pour inclure le cercle et les markers
        const allPoints = this.points.map(p => L.latLng(p.lat, p.lng));
        allPoints.push(userLatLng); // inclure la position utilisateur

        const bounds = L.latLngBounds(allPoints);
        map.fitBounds(bounds);

        // Ajouter les markers
        this.points.forEach(p => L.marker([p.lat, p.lng]).addTo(map));

        // Ajouter un marker pour l'utilisateur
        L.marker(userLatLng, { title: 'Vous êtes ici' }).addTo(map);
      }, err => {
        console.error('Erreur de géolocalisation :', err);
        // fallback si géolocalisation refusée
        map.setView([46.5, 2.5], 6);
        this.points.forEach(p => L.marker([p.lat, p.lng]).addTo(map));
      });
    } else {
      // fallback si géolocalisation non supportée
      map.setView([46.5, 2.5], 6);
      this.points.forEach(p => L.marker([p.lat, p.lng]).addTo(map));
    }
  }
}
