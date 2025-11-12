import { Component, OnInit } from '@angular/core';
import { Ingredient } from '../model/ingredient.model';
import * as fromShopping from '../shopping/store/shopping.reducer'
import * as ShoppingAction from '../shopping/store/shopping.action'
import { Observable } from 'rxjs';
import { Store } from '@ngrx/store';

@Component({
  selector: 'app-shopping-list',
  templateUrl: './shopping-list.component.html',
  styleUrls: ['./shopping-list.component.css']
})
export class ShoppingListComponent implements OnInit {
  shoppingState: Observable<{ingredients: Ingredient[]}>;

  constructor(private store: Store<fromShopping.AppState>) { }

  ngOnInit() {
    this.shoppingState = this.store.select('shopping');
  }

  OnclickIngredient(index: number) {
    this.store.dispatch(new ShoppingAction.StartEditing(index))
  }

}
