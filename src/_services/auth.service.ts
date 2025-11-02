import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

constructor() { }

loggedIn() {
  const token = localStorage.getItem('user')?.toString();
  if (token == "" || token == undefined || token ==null) {
    return false
  }
  else 
    return true
}

}
