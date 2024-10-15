import { Component } from '@angular/core';
import { RouterOutlet, RouterLinkActive, RouterModule } from '@angular/router';
import { BSComponent } from './bs/bs.component';
import { FormsModule } from '@angular/forms';
import { OComponentComponent } from './ocomponent/ocomponent.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLinkActive, RouterModule, BSComponent, FormsModule, OComponentComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'PlanetTest orbiting';
}
