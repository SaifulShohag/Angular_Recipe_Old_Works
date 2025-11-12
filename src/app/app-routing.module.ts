import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ShoppingComponent } from './feature/shopping/shopping.component';
import { ReceipeComponent } from './feature/receipe/receipe.component';
import { ReceipeStartComponent } from './feature/receipe-start/receipe-start.component';
import { ReceipeDetailsComponent } from './feature/receipe-details/receipe-details.component';
import { ReceipeEditComponent } from './feature/receipe-edit/receipe-edit.component';
import { SignUpComponent } from './auth/sign-up/sign-up.component';
import { SignInComponent } from './auth/sign-in/sign-in.component';

const routes: Routes = [
  { path: "shopping-list", component:ShoppingComponent },
  { path: "receipes", component: ReceipeComponent, children:[
    { path: "", component: ReceipeStartComponent },
    { path: "add-receipe", component: ReceipeEditComponent },
    { path: ":id", component: ReceipeDetailsComponent },
    { path: ":id/edit", component: ReceipeEditComponent }
  ]},
  { path: "sign-up", component: SignUpComponent },
  { path: "sign-in", component: SignInComponent },
  { path: "", redirectTo: "/receipes", pathMatch: "full" }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
