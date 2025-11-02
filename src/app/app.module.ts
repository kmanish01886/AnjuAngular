import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './header/header.component';
import { HistoryComponent } from './history/history.component';
import { HomeComponent } from './home/home.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { TextareaComponent } from './textarea/textarea.component';
import { UnauthorizedComponent } from './unauthorized/unauthorized.component';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { LoginComponent } from './login/login.component';
import { CommonModule } from '@angular/common';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ToastrModule } from 'ngx-toastr';
import { ClientsComponent } from './clients/clients.component';
import { NewClientComponent } from './new-client/new-client.component';
import { AddUserComponent } from './add-user/add-user.component';
import { KnowledgeBaseComponent } from './knowledge-base/knowledge-base.component';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';

@NgModule({
  declarations: [	
    AppComponent,
    HeaderComponent,
    HistoryComponent,
    HomeComponent,
    SidebarComponent,
    TextareaComponent,
    UnauthorizedComponent,
    LoginComponent,
    ClientsComponent,
    NewClientComponent,
    AddUserComponent,
    KnowledgeBaseComponent
   ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    CommonModule,
    ToastrModule.forRoot({
      positionClass: 'toast-bottom-right', // Set position to bottom-right
      timeOut: 3000, // Auto close in 3 seconds
      preventDuplicates: true, // Prevent duplicate toasts
      progressBar: true, // Show progress bar
    }),
    BrowserAnimationsModule,
    NgMultiSelectDropDownModule.forRoot()

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
