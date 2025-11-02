import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HistoryComponent } from './history/history.component';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';
import { ClientsComponent } from './clients/clients.component';
import { NewClientComponent } from './new-client/new-client.component';
import { AddUserComponent } from './add-user/add-user.component';
import { KnowledgeBaseComponent } from './knowledge-base/knowledge-base.component';
import { authGuard } from './auth.guard';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'Home', component: HomeComponent, canActivate: [authGuard] },
  { path: 'history', component: HistoryComponent },
  { path: 'conversations/:id', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'clients', component: ClientsComponent },
  // { path: 'new-client', component: NewClientComponent },
  { path: 'add-user', component: AddUserComponent },
  { path: 'knowledge-base', component: KnowledgeBaseComponent },
  //{ path: '401', component: UnauthorizedComponent },
  { path: '**', redirectTo: 'login', pathMatch: 'full' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
