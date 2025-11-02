import { Component } from '@angular/core';
import { AuthService } from '../_services/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'GenAI';
 
  constructor( private auth:AuthService){}

  loggedIn() {
    return this.auth.loggedIn();
  }
}
