import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { Home } from './layout/home/home';
import { Dashboard } from './dashboard/dashboard';
import { editHome } from './dashboard/home/home';
import { editAbout } from './dashboard/about/about';
import { editProjects } from './dashboard/projects/projects';
import { editContact } from './dashboard/contact/contact';
import { editSkills } from './dashboard/skills/skills';

export const routes: Routes = [
    {
        path: '', component: Layout,
    
    },
    {
        path: 'dashboard', component: Dashboard, children: [
            {path: 'editHome', component: editHome},
            {path: 'editAbout', component: editAbout},
            {path: 'editSkills', component: editSkills},
            {path: 'editProjects', component: editProjects},
            {path: 'editContact', component: editContact},
        ]
    }
];
