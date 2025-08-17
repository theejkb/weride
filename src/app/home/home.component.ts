import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-home',
    styleUrl: 'home.component.scss',
    standalone: true,
    imports: [CommonModule, FormsModule, RouterModule],
    template: `
        <!-- Hero Section -->
        <section class="hero">
            <div class="hero-content">
                <div class="hero-logo">
                    <img src="assets/logo_circle.svg" class="logo-icon" alt="Logo WeRide" height="200"/>
                    <h1 class="hero-title">WeRide</h1>
                </div>
                <p class="hero-subtitle">La communauté motarde se rassemble. Créez vos RDV, partagez vos trajets, roulez ensemble.</p>

                <div class="hero-actions">
                    <a href="#" class="hero-button primary">🏍️ Rejoindre maintenant</a>
                    <a href="#" class="hero-button secondary">📍 Voir les sorties</a>
                </div>
            </div>
        </section>

        <!-- Main Actions -->
        <section class="main-actions">
            <div class="section-header">
                <h2 class="section-title">Tout pour organiser vos sorties</h2>
                <p class="section-subtitle">Des outils simples et efficaces pour créer, partager et rejoindre des sorties moto en toute sécurité</p>
            </div>

            <div class="actions-grid">
                <div class="action-card">
                    <div class="action-icon">📍</div>
                    <h3 class="action-title">Créer un RDV</h3>
                    <p class="action-description">Définissez un point de rencontre, une heure et votre trajet. Les autres motards pourront vous rejoindre instantanément.</p>
                    <a href="#" class="action-button">Créer une sortie</a>
                </div>

                <div class="action-card">
                    <div class="action-icon">🗺️</div>
                    <h3 class="action-title">Rejoindre une sortie</h3>
                    <p class="action-description">Parcourez les sorties disponibles près de chez vous et rejoignez d'autres passionnés pour des balades inoubliables.</p>
                    <a href="#" class="action-button">Voir les sorties</a>
                </div>

                <div class="action-card">
                    <div class="action-icon">👥</div>
                    <h3 class="action-title">Votre communauté</h3>
                    <p class="action-description">Créez votre profil, rejoignez des groupes et restez en contact avec vos compagnons de route favoris.</p>
                    <a href="#" class="action-button">Ma communauté</a>
                </div>
            </div>
        </section>

        <!-- Stats -->
        <section class="stats">
            <div class="stats-container">
                <div class="stat-item">
                    <span class="stat-number">2.5k+</span>
                    <span class="stat-label">Motards actifs</span>
                </div>
                <div class="stat-item">
                    <span class="stat-number">850+</span>
                    <span class="stat-label">Sorties organisées</span>
                </div>
                <div class="stat-item">
                    <span class="stat-number">150+</span>
                    <span class="stat-label">Kilomètres partagés</span>
                </div>
                <div class="stat-item">
                    <span class="stat-number">95%</span>
                    <span class="stat-label">Satisfaction</span>
                </div>
            </div>
        </section>
    `
})
export class HomeComponent {

}
