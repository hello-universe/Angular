import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = '2_Counter_App';
  value:number = 0;
  handleCounter(val:string){
    if(val=="minus"){
        if(this.value==0){
            return ;
        }
        this.value = this.value-1;
    }
    else if(val=="reset"){
        this.value = 0;
    }
    else{
        this.value = this.value+1;
    }
  }
}
