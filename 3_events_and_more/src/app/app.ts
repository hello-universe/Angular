import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  imagePath:string = "images/my-notion-face-customized.png";
  name:string = "";
  displayName:string = "";
  handleMouseEvent(event:MouseEvent){
    // console.log(event);
    console.log(event.type);
  }
  handleInputEvent(event:Event){
    // console.log(event);
    // console.log(event.type);
    // console.log((event.target as HTMLInputElement).value);
    this.name = (event.target as HTMLInputElement).value;
  }
  handleGetName(){
    this.displayName = this.name;
  }

  log(value:string){
    console.log(value);
  }
}
