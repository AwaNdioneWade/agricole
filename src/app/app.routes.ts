import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { CaisseRegionale } from './pages/caisse-regionale/caisse-regionale';

export const routes: Routes = [
    {
        path: '',
        component: Home
    },
    {
        path: 'caisse-regionale',
        component: CaisseRegionale
    }
];
