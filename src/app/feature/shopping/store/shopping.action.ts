import { Action } from '@ngrx/store';
import { Ingredient } from '../../model/ingredient.model';

export const ADD_INGREDIENT = "ADD_INGRIDIENT";
export const ADD_INGREDIENTS = "ADD_INGRIDIENTS";
export const UPDATE_INGREDIENTS = "UPDATE_INGRIDIENTS";
export const DELETE_INGREDIENT = "DELETE_INGRIDIENT";
export const START_EDIT = "START_EDIT"

export class AddIngredient implements Action{
    readonly type = ADD_INGREDIENT;
    constructor(public payload: Ingredient) {}
}

export class AddIngredients implements Action {
    readonly type = ADD_INGREDIENTS;
    constructor(public payload: Ingredient[]) {}
}
export class UpdateIngredients implements Action {
    readonly type = UPDATE_INGREDIENTS;
    constructor(public payload: {index: number, newIngredient: Ingredient}) {}
}
export class DeleteIngredients implements Action {
    readonly type = DELETE_INGREDIENT;
    constructor(public payload: number) {}
}
export class StartEditing implements Action {
    readonly type = START_EDIT;
    constructor(public payload: number) {}
}

export type ShoppingActions = AddIngredient | AddIngredients | UpdateIngredients | DeleteIngredients
    | StartEditing;