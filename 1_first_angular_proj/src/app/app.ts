import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Login } from "./login/login";
import { ProfileComponent } from "./profile/profile";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Login, ProfileComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = '1_first_angular_proj';
  x = 5;
  y = 3;
  handleClick(){
    console.log("Button clicked!");
    this.otherFunction();
  }
  otherFunction(){
    console.log("Other function called");
  }
  sum(a:number, b:number){
    console.log(a+b);
  }
}
