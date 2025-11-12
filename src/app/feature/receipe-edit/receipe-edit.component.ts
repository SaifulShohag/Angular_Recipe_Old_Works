import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { FormGroup, FormBuilder, Validators, FormArray } from '@angular/forms';
import { ReceipeService } from 'src/app/services/receipe.service';

@Component({
  selector: 'app-receipe-edit',
  templateUrl: './receipe-edit.component.html',
  styleUrls: ['./receipe-edit.component.css']
})
export class ReceipeEditComponent implements OnInit {
  editmode = false;
  receipeForm: FormGroup;
  id: number;

  constructor(private route: ActivatedRoute, private fb: FormBuilder,
    private receipeSrv: ReceipeService, private router: Router) { }

  ngOnInit() {
    this.route.params.subscribe(
      (param: Params) => {
        this.id = +param['id'];
        this.editmode = param['id'] != null;
        this.initForm();
      });
  }

  initForm() {
    let receipeName = '';
    let receipeDescription = '';
    let receipeImagePath = '';
    let receipeIngredients = this.fb.array([]);

    if(this.editmode){
      const receipe = this.receipeSrv.getReceipe(this.id);
      receipeName = receipe.name;
      receipeDescription = receipe.description;
      receipeImagePath = receipe.imagePath;
      if(receipe.ingredients) {
        for (let ingredient of receipe.ingredients){
          receipeIngredients.push(
            this.fb.group({
              name: [ingredient.name, Validators.required],
              amount: [ingredient.amount, [Validators.required, Validators.pattern(/^[1-9]+[0-9]*$/)]] 
            })
          )
        }
      }
    } 

    this.receipeForm = this.fb.group({
      name: [receipeName, Validators.required],
      imagePath: [receipeImagePath, Validators.required],
      description: [receipeDescription, Validators.required],
      ingredients: receipeIngredients
    })
  }

  onAddIngredient() {
    (<FormArray>this.receipeForm.get('ingredients')).push(
      this.fb.group({
        name: ['', Validators.required],
        amount: ['', [Validators.required, Validators.pattern(/^[1-9]+[0-9]*$/)]] 
      })
    )
  }

  onDeleteIngredient(index: number) {
    (<FormArray>this.receipeForm.get('ingredients')).removeAt(index);
  }

  onSubmit() {
    if (this.editmode){
      this.receipeSrv.updateReceipe(this.receipeForm.value, this.id);
      this.router.navigate(['/receipes', this.id]);
    }else {
      this.receipeSrv.addReceipe(this.receipeForm.value);
      this.router.navigate(['/receipes', this.receipeSrv.getReceipes().length - 1]);
    }
  }

  onCancel() {
    this.router.navigate(['../'], {relativeTo: this.route});
  }

}
