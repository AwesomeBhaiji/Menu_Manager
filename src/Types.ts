export type Menu = {
    id: string;
    name: string;
    ingredients: Ingredient[];
    recipes: Recipe[];
}

export type Recipe = {
    id: string;
    name: string;
    ingredients: {id: string, quantity: number}[];
    filling_per_size: {XSmall: number, Small: number, Medium: number, Big: number};
}

export type Ingredient = {
    id: string; 
    name: string;
    quantity: number;
    measurement: string;
}