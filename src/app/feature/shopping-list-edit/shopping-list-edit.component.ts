import { Component, OnInit, ViewChild, OnDestroy } from '@angular/core';
import * as ShoppingAction from '../shopping/store/shopping.action'
import * as fromShopping from '../shopping/store/shopping.reducer'
import { NgForm } from '@angular/forms';
import { Ingredient } from '../model/ingredient.model';
import { Subscription } from 'rxjs';
import { Store } from '@ngrx/store';

@Component({
  selector: 'app-shopping-list-edit',
  templateUrl: './shopping-list-edit.component.html',
  styleUrls: ['./shopping-list-edit.component.css']
})
export class ShoppingListEditComponent implements OnInit, OnDestroy {
  @ViewChild('f', { static: true }) slForm: NgForm;
  subscription: Subscription;
  editedItem: Ingredient;
  editedItemIndex: number;
  editMode = false;

  constructor(private store: Store<fromShopping.AppState>) { }

  ngOnInit() {
    this.subscription = this.store.select("shopping").subscribe(data => {
      if(data.editItemIndex > -1) {
        this.editedItem = data.editedItem;
        this.editedItemIndex = data.editItemIndex;
        this.editMode = true;
        this.slForm.setValue({
          name: this.editedItem.name,
          amount: this.editedItem.amount
        });
      }else {
        this.editMode = false;
      }
    });
  }
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  OnSubmit(form: NgForm) {
    if (this.editMode) {
      this.store.dispatch(new ShoppingAction
        .UpdateIngredients({index: this.editedItemIndex, newIngredient: form.value}));
      this.editMode = false;
      form.reset();
    } else {
      this.store.dispatch(new ShoppingAction.AddIngredient(form.value));
      form.reset();
    }
  }
  onCancel() {
    this.slForm.reset();
  }
  onDelete() {
    this.store.dispatch(new ShoppingAction.DeleteIngredients(this.editedItemIndex));
    this.slForm.reset();
  }

}
