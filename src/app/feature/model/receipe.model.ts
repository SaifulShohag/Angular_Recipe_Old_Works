import { Ingredient } from './ingredient.model';

export interface Receipe {
    name: string;
    description: string;
    imagePath: string;
    ingredients: Ingredient[];
}