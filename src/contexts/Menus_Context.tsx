import { createContext, useState, type ReactNode } from "react";
import type { Ingredient, Menu, Recipe } from "../Types";
import { test_menus } from "../data";

function Use_Menus() {
    console.log("Using Menus");

    // SECTION MENUS
    const [menus, Set_Menus] = useState<Menu[]>(test_menus);
    const [active_menu, Set_Active_Menu] = useState<Menu | null>(null);
    const [active_ingredient, Set_Active_Ingredient] = useState<Ingredient | null>(null);
    const [active_recipe, Set_Active_Recipe] = useState<Recipe | null>(null);

    function Reset_States(menu: boolean, ingredient: boolean, recipe: boolean) {
        if (menu) Set_Active_Menu(null);
        if (ingredient) Set_Active_Ingredient(null);
        if (recipe) Set_Active_Recipe(null);
    }

    function Upsert_Menu(new_menu: Menu) {
        Set_Menus((current) => active_menu ? current.map((menu) => menu.id === new_menu.id ? new_menu : menu) : [...menus, new_menu]);
        Set_Active_Menu(new_menu);
        Reset_States(false, true, true);
    }

    function Remove_Menu(id: string) {
        if (!window.confirm("Do you want to delete this menu?")) return;

        Set_Menus((current) => current.filter((menu) => menu.id !== id));
        Reset_States(true, true, true);
    }

    function Edit_Menu(menu: Menu) {
        Set_Active_Menu(menu);
        Reset_States(false, true, true);
    }
    // !SECTION

    // SECTION INGREDIENTS
    function Upsert_Ingredient(new_ingredient: Ingredient) {
        if (!active_menu) return;

        const updated_ingredients = active_ingredient
            ? active_menu.ingredients.map((ingredient) => ingredient.id === new_ingredient.id ? new_ingredient : ingredient)
            : [...active_menu.ingredients, new_ingredient];

        const updated_menu = {
            ...active_menu,
            ingredients: updated_ingredients,
        };

        Set_Menus((current) => current.map((menu) => menu.id === updated_menu.id ? updated_menu : menu));
        Set_Active_Menu(updated_menu);
        Reset_States(false, true, false);
    }

    function Edit_Ingredient(id: string) {
        if (active_menu) Set_Active_Ingredient(active_menu.ingredients.filter((ingredient) => ingredient.id == id)[0]);
    }

    function Remove_Ingredient(id: string) {
        if (!active_menu) return;

        const updated_menu = {
            ...active_menu,
            ingredients: active_menu.ingredients.filter((ingredient) => ingredient.id !== id),
        };

        Set_Menus((current) => current.map((menu) => menu.id === updated_menu.id ? updated_menu : menu));
        Set_Active_Menu(updated_menu);
        Reset_States(false, true, false);
    }
    // !SECTION

    // SECTION RECIPES
    function Upsert_Recipe(new_recipe: Recipe) {
        if (!active_menu) return;

        const updated_recipes = active_recipe
            ? active_menu.recipes.map((recipe) => recipe.id === new_recipe.id ? new_recipe : recipe)
            : [...active_menu.recipes, new_recipe];

        const updated_menu = {
            ...active_menu,
            recipes: updated_recipes,
        };

        Set_Menus((current) => current.map((menu) => menu.id === updated_menu.id ? updated_menu : menu));
        Set_Active_Menu(updated_menu);
        Reset_States(false, false, true);
        
    }

    function Edit_Recipe(id: string) {
        if (active_menu) Set_Active_Recipe(active_menu.recipes.filter((recipe) => recipe.id == id)[0]);
    }

    function Remove_Recipe(id: string) {
        if (!active_menu) return;

        const updated_menu = {
            ...active_menu,
            recipes: active_menu.recipes.filter((recipe) => recipe.id !== id),
        };

        Set_Menus((current) => current.map((menu) => menu.id === active_menu.id ? updated_menu : menu));
        Set_Active_Menu(updated_menu);
        Reset_States(false, false, true);
    }
    // !SECTION

    return {
        menus,
        active_menu,
        Upsert_Menu,
        Remove_Menu,
        Edit_Menu,

        active_ingredient,
        Upsert_Ingredient,
        Edit_Ingredient,
        Remove_Ingredient,

        active_recipe,
        Upsert_Recipe,
        Edit_Recipe,
        Remove_Recipe,
    };
}

export const Menus_Context = createContext<ReturnType<typeof Use_Menus>>({} as ReturnType<typeof Use_Menus>);

export const Menus_Provider = ({ children }: {children: ReactNode}) => {
    return (
        <Menus_Context.Provider value={Use_Menus()}>
            {children}
        </Menus_Context.Provider>
    );
};