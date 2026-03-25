import type { Menu } from "./Types";

export const test_menus: Menu[] = [
    {
        id: crypto.randomUUID(),
        name: "Menu 1",
        ingredients: [
            {
                id: "ingredient-1-id",
                name: "Ingredient 1",
                quantity: 0,
                measurement: "ml",
            },
            {
                id: "ingredient-2-id",
                name: "Ingredient 2",
                quantity: 0,
                measurement: "slices",
            },
        ],
        recipes: [
            {
                id: crypto.randomUUID(),
                name: "Recipe 1",
                ingredients: [
                    {
                        id: "ingredient-2-id",
                        quantity: 5,
                    },
                    {
                        id: "ingredient-1-id",
                        quantity: 20,
                    },
                ],
                filling_per_size: {
                    XSmall: 10,
                    Small: 5,
                    Medium: 2,
                    Big: 1,
                }
            },
        ],
    },
    {
        id: crypto.randomUUID(),
        name: "Menu 2",
        ingredients: [
            {
                id: "ingredient-1-id",
                name: "Ingredient 1",
                quantity: 0,
                measurement: "ml",
            },
        ],
        recipes: [],
    },
    {
        id: crypto.randomUUID(),
        name: "Menu 3",
        ingredients: [
            {
                id: "ingredient-2-id",
                name: "Ingredient 2",
                quantity: 0,
                measurement: "slices",
            },
        ],
        recipes: [],
    }
];

export const measurements = {
    "g": "Grams",
    "kg": "Kilograms",
    "ml": "Milliliters",
    "l": "Liters",
    "tsp": "Teaspoon",
    "tbsp": "Tablespoon",
    "cup": "Cup",
}