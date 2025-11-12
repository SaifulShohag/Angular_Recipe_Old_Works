import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { StoreModule } from '@ngrx/store';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './header/header/header.component';
import { ShoppingListComponent } from './feature/shopping-list/shopping-list.component';
import { ReceipeListComponent } from './feature/receipe-list/receipe-list.component';
import { ShoppingListEditComponent } from './feature/shopping-list-edit/shopping-list-edit.component';
import { ReceipeItemComponent } from './feature/receipe-item/receipe-item.component';
import { ReceipeDetailsComponent } from './feature/receipe-details/receipe-details.component';
import { ReceipeComponent } from './feature/receipe/receipe.component';
import { ShoppingComponent } from './feature/shopping/shopping.component';
import { DropdownDirective } from './derective/dropdown.directive';
import { ReceipeEditComponent } from './feature/receipe-edit/receipe-edit.component';
import { ReceipeStartComponent } from './feature/receipe-start/receipe-start.component';
import { SignInComponent } from './auth/sign-in/sign-in.component';
import { SignUpComponent } from './auth/sign-up/sign-up.component';
import { ReceipeService } from './services/receipe.service';
import { ShoppingReducer } from './feature/shopping/store/shopping.reducer';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    ShoppingListComponent,
    ReceipeListComponent,
    ShoppingListEditComponent,
    ReceipeItemComponent,
    ReceipeDetailsComponent,
    ReceipeComponent,
    ShoppingComponent,
    DropdownDirective,
    ReceipeEditComponent,
    ReceipeStartComponent,
    SignInComponent,
    SignUpComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    StoreModule.forRoot({shopping: ShoppingReducer})
  ],
  providers: [
    ReceipeService
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
