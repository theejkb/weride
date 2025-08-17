import {Component, inject, OnInit} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {RouterModule} from '@angular/router';
import {CommonModule} from '@angular/common';
import {AuthService} from "../../core/auth.service";

@Component({
    selector: 'app-navbar',
    standalone: true,
    styleUrl: 'navbar.component.scss',
    imports: [CommonModule, FormsModule, RouterModule],
    template: `
        <nav class="navbar" id="navbar">
            <div class="desktop-nav">
                <div class="desktop-nav-container">
                    <a href="#" class="logo">
                        <img src="assets/logo_circle.svg" class="logo-icon" alt="Logo WeRide" height="50"/>
                        <span class="logo-text">WeRide</span>
                    </a>
    
                    <ul class="nav-menu" id="nav-menu">
                        <li><a class="nav-link" routerLink="/home">Accueil</a></li>
                        <li><a class="nav-link" routerLink="/map">Carte</a></li>
                        <li><a class="nav-link" routerLink="/rendezvous">Créer</a></li>
                        <li><a class="nav-link" routerLink="/">Groupes</a></li>
                        <li *ngIf="user$ | async as user;"><a class="nav-link" routerLink="/profil">{{user.displayName}}</a></li>
                        <li><a class="cta-button" style="cursor:pointer">Proposer une balade</a></li>
                    </ul>
                </div>
            </div>
            <div class="mobile-nav">
                <div class="mobile-nav-container">
                    <a href="/home" class="mobile-nav-item active">
                        <span class="mobile-nav-icon">🏠</span>
                        <span class="mobile-nav-text">Accueil</span>
                    </a>
                    <a href="/map" class="mobile-nav-item">
                        <span class="mobile-nav-icon">🗺️</span>
                        <span class="mobile-nav-text">Carte</span>
                    </a>
                    <a href="/rendezvous" class="mobile-nav-item">
                        <span class="mobile-nav-icon">➕</span>
                        <span class="mobile-nav-text">Créer</span>
                    </a>
                    <a href="/home" class="mobile-nav-item">
                        <span class="mobile-nav-icon">👥</span>
                        <span class="mobile-nav-text">Groupes</span>
                    </a>
                    <a *ngIf="user$ | async as user; else login" href="#" class="mobile-nav-item">
                        <span class="mobile-nav-icon">👤</span>
                        <span class="mobile-nav-text">Profil</span>
                    </a>
                    
                    <ng-template #login>
                        <a href="/login" class="mobile-nav-item">
                            <span class="mobile-nav-icon">👤</span>
                            <span class="mobile-nav-text">Login</span>
                        </a>
                    </ng-template>

                    <a *ngIf="user$ | async as user;" href="#" class="mobile-nav-item">
                        <span (click)="logout()" class="mobile-nav-text">Logout</span>
                    </a>
                </div>
            </div>
        </nav>
    `
})
export class NavbarComponent implements OnInit {
    private authService = inject(AuthService);

    user$ = this.authService.user$;

    ngOnInit() {
        console.log(this.user$)
    }

    logout() {
        this.authService.logout().then(() => {
            location.href = '/home';
        });
    }
}
