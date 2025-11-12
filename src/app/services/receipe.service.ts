import { Injectable } from '@angular/core';
import { Receipe } from '../feature/model/receipe.model';
import { Subject } from 'rxjs';

@Injectable()
export class ReceipeService {
  private receipes: Receipe[] = [
    {name: "Jacket", description: "I don't know. Stay with me till the end", imagePath: "../../../assets/image/1.jpg",
    ingredients: [{name: 'Rice', amount: 2}, {name: 'Potato', amount: 3}, {name: 'Meat', amount: 1}] },
    {name: "shoe", description: "I don't know. Stay with me till the end", imagePath:"../../../assets/image/2.jpg",
    ingredients: [{name: 'Bread', amount: 2}, {name: 'Chicken', amount: 2}, {name: 'Leaf', amount: 1}] },
    {name: "Baseball Cap", description: "I don't know. Stay with me till the end", imagePath:"../../../assets/image/3.jpg",
    ingredients: [{name: 'Flour', amount: 2}, {name: 'Meat', amount: 3}] }
  ];
  receipeChanged = new Subject<Receipe[]>();

  constructor() { }

  getReceipes() {
    return this.receipes.slice();
  }
  getReceipe(index: number){
    return this.receipes[index];
  }
  addReceipe(receipe: Receipe){
    this.receipes.push(receipe);
    this.receipeChanged.next(this.receipes.slice())
  }
  updateReceipe(receipe: Receipe, index: number){
    this.receipes[index] = receipe;
    this.receipeChanged.next(this.receipes.slice())
  }
  deleteReceipe(index: number) {
    this.receipes.splice(index, 1);
    this.receipeChanged.next(this.receipes.slice());
  }
}
