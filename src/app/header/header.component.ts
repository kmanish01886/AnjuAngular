import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GetServiceService } from '../../_services/getService.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent implements OnInit {
  Profile: any = [];
  ProfileImage: string = 'https://mycii.in/';
  @Input() ProfileData: any[] | undefined;
  ClientId: any;
  clientDetails: any;
  userProfile: string = '';


  constructor(private router: Router, private _service: GetServiceService) { }

  ngOnInit(): void {
    // this.Profile = this.Auth.DecodeToken();
    // this.ProfileImage += this.Profile.profileimage;
    const userString: any = localStorage.getItem('user');
    const user = JSON.parse(userString)
    this.ClientId = user.ClientId;
    this.GetClientInfo(this.ClientId);
    this.getUserProfile();
  }

  logout() {
    debugger
    localStorage.setItem('user', '');
    // localStorage.clear();

    this.router.navigate(['/login']);
  }


  GetClientInfo(ClientId: any) {
    this._service.GetClientsDetails(ClientId).subscribe({
      next: (response: any) => {
        this.clientDetails = response
      },
      error: () => {

      }
    })
  }

  getUserProfile() {
    const userData = localStorage.getItem('user');
    if (userData) {
      const parsedUser = JSON.parse(userData);
      this.userProfile = parsedUser.ProfileImage;
    }
  }
}