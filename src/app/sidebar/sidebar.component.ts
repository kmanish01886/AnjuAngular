import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { GetServiceService } from '../../_services/getService.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css',
})
export class SidebarComponent {
  // classApplied = false;
  // CollapsMenutext = false;
  // isMobile = false;
  menuHeight = 0;
  screenHeight: number = 0;
  screenWidth: number = 0;
  Profile: any = [];
  classApplied = true;
  CollapsMenutext = true;
  isMobile = false;
  userName: string = '';
  userEmail: string = '';
  userProfile: string = '';
  token: any;
  constructor(private route: Router, private _services: GetServiceService) {
    //this.token = localStorage.getItem('user');
  }

  // toggleMenu() {
  //   this.classApplied = !this.classApplied;
  //   if (!this.isMobile) this.CollapsMenutext = !this.CollapsMenutext;
  // }

  ngOnInit() {
    this.getUserProfile();
    this._services.menuState$.subscribe((state) => {
      this.classApplied = state;
    });

    this._services.collapseMenuTextState$.subscribe((state) => {
      this.CollapsMenutext = state;
    });
  }

  toggleMenu() {
    this._services.toggleMenu(
      this.classApplied,
      this.isMobile,
      this.CollapsMenutext
    );
  }
  NewChat() {
    this._services.startNewChat();
    this.classApplied = this.classApplied;
    console.log('New chat started');
    this.route.navigate(['/Home']);
  }

  getUserProfile() {
    const userData = localStorage.getItem('user');
    if (userData) {
      const parsedUser = JSON.parse(userData);
      this.userName = parsedUser.UserName;
      this.userEmail = parsedUser.UserEmail;
      this.userProfile = parsedUser.ProfileImage;
    }
  }
}
