import { Routes } from '@angular/router';
import { BSComponent } from './bs/bs.component';
import { OComponentComponent } from './ocomponent/ocomponent.component';

export const routes: Routes = [
    {path: 'bs', component: BSComponent },
    {path: 'ocomponent', component: OComponentComponent}
];
