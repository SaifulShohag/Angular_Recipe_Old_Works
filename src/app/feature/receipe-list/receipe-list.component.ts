import { Component, OnInit, OnDestroy } from '@angular/core';
import { Receipe } from '../model/receipe.model';
import { ReceipeService } from 'src/app/services/receipe.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-receipe-list',
  templateUrl: './receipe-list.component.html',
  styleUrls: ['./receipe-list.component.css']
})
export class ReceipeListComponent implements OnInit, OnDestroy {
  receipes: Receipe[];
  subscription: Subscription;

  constructor(private receipeSrv: ReceipeService) { }

  ngOnInit() {
    this.subscription = this.receipeSrv.receipeChanged.subscribe(
      (receipe: Receipe[]) => {
        this.receipes = receipe;
      }
    )
    this.receipes = this.receipeSrv.getReceipes();
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
