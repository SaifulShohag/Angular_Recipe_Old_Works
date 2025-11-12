import * as ShoppingAction from './shopping.action'
import { Ingredient } from '../../model/ingredient.model';

export interface AppState {
    shopping: State;
}
export interface State {
    ingredients: Ingredient[];
    editedItem: Ingredient;
    editItemIndex: number;
}

const initailstate: State = {
    ingredients: [
        {name: 'Apple', amount: 10}, 
        {name: 'Orange', amount: 5}, 
        {name: 'Banana', amount: 7}
    ],
    editedItem: null,
    editItemIndex: -1
};

export function ShoppingReducer(state = initailstate, action: ShoppingAction.ShoppingActions) {
    switch(action.type){
        case ShoppingAction.ADD_INGREDIENT:
            return {
                ...state,
                ingredients: [...state.ingredients, action.payload]
            };
        case ShoppingAction.ADD_INGREDIENTS:
            return {
                ...state,
                ingredients: [...state.ingredients, ...action.payload]
            };
        case ShoppingAction.UPDATE_INGREDIENTS:
            const ingredient = state.ingredients[action.payload.index];
            const updatedIngredient = {
                ...ingredient,
                ...action.payload.newIngredient
            };

            const ingredients = [...state.ingredients];
            ingredients[action.payload.index] = updatedIngredient;
            return {
                ...state,
                ingredients: ingredients,
                editItem: null,
                editItemIndex: -1
            };
        case ShoppingAction.DELETE_INGREDIENT:
            const OldIngredients = [...state.ingredients];
            OldIngredients.splice(action.payload, 1);
            return {
                ...state,
                ingredients: OldIngredients,
                editItemIndex: -1,
                editItem: null
            };
        case ShoppingAction.START_EDIT:
            const editItem = {...state.ingredients[action.payload]};
            return {
                ...state,
                editedItem: editItem,
                editItemIndex: action.payload
            };

        default: return state;
    }
    
}