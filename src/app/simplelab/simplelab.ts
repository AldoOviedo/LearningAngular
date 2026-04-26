import { Component } from '@angular/core';

@Component({
  selector: 'app-simplelab',
  imports: [],
  templateUrl: './simplelab.html',
  styleUrl: './simplelab.css',
})
export class Simplelab {

  // Objects 
  x: string = "john";
  newName: string = "sss"

  //Methods where you do something with the objects you create
  addToName(x: string){
    this.newName = x += "ooooo";
    return this.newName;
  }

}
