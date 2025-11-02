import { Component, HostListener, OnInit, Output, EventEmitter } from '@angular/core';
import { GetServiceService } from '../../_services/getService.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  userEmail: string = '';
  password: string = '';
  loginResponse: any;
  errorMessage: string = '';

  @Output() login = new EventEmitter<boolean>(); // Notify parent component

  constructor(private _services: GetServiceService, private router: Router, private toastr: ToastrService) {
    
  }

  ngOnInit(): void {
    localStorage.removeItem('user');

  }

  onLogin(): void {
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!this.userEmail && !this.password) {
      this.toastr.warning('Please enter your email & password.', 'Warning');
      return;
    }
    if (!this.userEmail) {
      this.toastr.warning('Please enter your email.', 'Warning');
      return;
    }
    if (!emailPattern.test(this.userEmail)) {
      this.toastr.warning('Please enter a valid email address.', 'Warning');
      return;
    }
    if (!this.password) {
      this.toastr.warning('Please enter your password.', 'Warning');
      return;
    }

    this._services.login(this.userEmail, this.password).subscribe({
      next: (response: any) => {
        if (response.status) {
          localStorage.setItem('user', JSON.stringify(response)); // Store user info
          this.login.emit(true); // Notify parent component of successful login
          this.router.navigate(['/Home']);

          // localStorage.setItem('user', response.UserId);
          // this.login.emit(true);
          //       this.router.navigate(['/Home']);
        } else {
          if (response.error.includes('Invalid password')) {
            this.toastr.error('Incorrect password. Please try again.', 'Error');
          } else if (response.error.includes('Invalid email')) {
            this.toastr.error('Email not found. Please check and try again.', 'Error');
          } else {
            this.toastr.error('Login failed. Please check your credentials.', 'Error');
          }
          this.login.emit(false); // Notify parent of failed login
        }
      },
      error: (error) => {
        console.error('Login Failed:', error);
        this.toastr.error('Something went wrong. Please try again later.', 'Error');
        this.login.emit(false);
      }
    });
  }

  @HostListener('document:keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      this.onLogin();
    }
  }
}
