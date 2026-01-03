import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  displayBox:Boolean = true;
  isBlueBox2:Boolean = true;
  box3Color:string = "red";
  colorValue:string = "";
  caseValue:Number = 1;
  users:Array<string> = ["Amit", "Ankit", "Asheesh"]
  students = [
  {
    name: "Alice Johnson",
    dob: "1990-04-12",
    email: "alice.johnson@example.com"
  },
  {
    name: "Bob Smith",
    dob: "1985-09-30",
    email: "bob.smith@example.com"
  },
  {
    name: "Charlie Lee",
    dob: "1992-06-15",
    email: "charlie.lee@example.com"
  }
];
    emptyUsers:Array<string> = [];

  toggleBoxDisplay(){
    this.displayBox = !this.displayBox;
  }

  toggleBlueBox(){
    this.isBlueBox2 = !this.isBlueBox2;
  }

  changeBox3Color(val:string){
     this.colorValue = val;
  }

  changeCaseValue(val:Number){
    this.caseValue = val;
  }
}
