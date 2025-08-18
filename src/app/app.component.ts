import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import {NavbarComponent} from "./shared/navbar/navbar.component";

@Component({
  selector: 'app-root',
  styleUrls: ['app.component.scss'],
  standalone: true,
  imports: [RouterModule, CommonModule, NavbarComponent],
  template: `
    <app-navbar></app-navbar>
    <div class="main-container">
        <router-outlet></router-outlet>
    </div>
  `,
})
export class AppComponent {

}
