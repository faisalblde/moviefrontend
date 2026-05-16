import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HomeComponent } from '../../components/home/home';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, HomeComponent],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {

  email: string = '';

  password: string = '';

  signupEmail: string = '';

  signupPassword: string = '';

  isLoggedIn: boolean = false;

  showSignup: boolean = false;

  login(){

    if(this.email === '' || this.password === ''){

      alert("Please enter all fields");

      return;

    }

    const savedEmail = localStorage.getItem('email');

    const savedPassword = localStorage.getItem('password');

    if(
      this.email === savedEmail &&
      this.password === savedPassword
    ){

      this.isLoggedIn = true;

    }
    else{

      alert("Invalid Credentials");

    }

  }

  signup(){

    if(
      this.signupEmail === '' ||
      this.signupPassword === ''
    ){

      alert("Please fill all fields");

      return;

    }

    localStorage.setItem('email', this.signupEmail);

    localStorage.setItem('password', this.signupPassword);

    alert("Account Created Successfully");

    this.showSignup = false;

  }

}