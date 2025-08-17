import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import {RendezVousListComponent} from "./rendezvous-list.component";
import {MapModule} from "../map/map.module";

@NgModule({
  declarations: [
    RendezVousListComponent,
    // RendezvousDetailComponent,
    // RendezvousCreateComponent
  ],
    imports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        RouterModule.forChild([
            {path: '', component: RendezVousListComponent},
            // { path: 'create', component: RendezvousCreateComponent },
            // { path: ':id', component: RendezvousDetailComponent }
        ]),
        MapModule
    ]
})
export class RendezvousModule {}
