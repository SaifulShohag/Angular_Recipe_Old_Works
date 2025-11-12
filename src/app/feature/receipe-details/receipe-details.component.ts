import { Component, OnInit, Input } from '@angular/core';
import { Receipe } from '../model/receipe.model';
import { Router, ActivatedRoute, Params } from '@angular/router';
import { ReceipeService } from 'src/app/services/receipe.service';
import * as ShoppingAction from '../shopping/store/shopping.action'
import * as fromShopping from '../shopping/store/shopping.reducer'
import { Store } from '@ngrx/store';

@Component({
  selector: 'app-receipe-details',
  templateUrl: './receipe-details.component.html',
  styleUrls: ['./receipe-details.component.css']
})
export class ReceipeDetailsComponent implements OnInit {
  @Input() receipe: Receipe;
  id: number;

  constructor(private store: Store<fromShopping.AppState>, private router: Router,
    private receipeSrv: ReceipeService, private route: ActivatedRoute) { }

  ngOnInit() {
    this.route.params.subscribe(
      (params:Params) => {
        this.id = +params['id'];
        this.receipe = this.receipeSrv.getReceipe(this.id);
      }
    );
  }

  onAddIngredientToShoppinglist() {
    this.store.dispatch(new ShoppingAction.AddIngredients(this.receipe.ingredients))
    this.router.navigateByUrl("/shopping-list");
  }

  onDeleteReceipe() {
    this.receipeSrv.deleteReceipe(this.id);
    this.router.navigate(['../'], {relativeTo: this.route});
  }

}
