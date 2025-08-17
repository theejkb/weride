import {Routes} from '@angular/router';
import {LoginComponent} from './auth/login/login.component';
import {SignupComponent} from './auth/signup/signup.component';
import {MapComponent} from './map/map.component';
import {RendezVousListComponent} from "./rendezvous/rendezvous-list.component";
import {HomeComponent} from "./home/home.component";

export const routes: Routes = [
    {path: 'home', component: HomeComponent},
    {path: 'map', component: MapComponent},
    {path: 'rendezvous', component: RendezVousListComponent},
    {path: 'signup', component: SignupComponent},
    {path: 'login', component: LoginComponent},
];
