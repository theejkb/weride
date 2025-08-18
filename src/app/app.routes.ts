import {Routes} from '@angular/router';
import {LoginComponent} from './auth/login/login.component';
import {SignupComponent} from './auth/signup/signup.component';
import {MapComponent} from './map/map.component';
import {HomeComponent} from "./home/home.component";
import {RendezvousListComponent} from "./rendezvous/rendezvous-list.component";
import {CreateRendezvousComponent} from "./rendezvous/create/create-rendezvous.component";
import {RdvDetailComponent} from "./rendezvous/detail/rdv-detail.component";
import {ProfilComponent} from "./profile/profil.component";

export const routes: Routes = [
    {path: '', component: HomeComponent},
    {path: 'map', component: MapComponent},
    {path: 'profil', component: ProfilComponent},
    {path: 'rdv', component: RendezvousListComponent},
    {path: 'rdv/create', component: CreateRendezvousComponent},
    {path: 'rdv/:id', component: RdvDetailComponent },
    {path: 'signup', component: SignupComponent},
    {path: 'login', component: LoginComponent},
];
