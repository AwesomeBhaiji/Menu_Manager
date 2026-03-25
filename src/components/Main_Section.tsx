import { Pen, Trash } from "lucide-react";
import Menu_Table from "./Menu_Table";
import { useContext, useEffect, useState } from "react";
import { Menus_Context } from "../contexts/Menus_Context";

export default function Main_Section() {
    const {
        active_menu,
        Upsert_Menu,
        Remove_Menu,
        
        Edit_Ingredient,
        Remove_Ingredient,
        
        Edit_Recipe,
        Remove_Recipe,
    } = useContext(Menus_Context);
    
    const [name_input, Set_Name] = useState("");
    const menu_name = active_menu != null ? active_menu.name : "";
    useEffect(() => Set_Name(menu_name), [menu_name]);
    
    if (!active_menu) return;
    
    function Edit_Menu(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!name_input.trim() || !active_menu) return;

        Upsert_Menu({
            ...active_menu,
            name: name_input,
        });
    }

    const ingredient_actions = {
        "Edit Ingredient": Edit_Ingredient,
        "Remove Ingredient": Remove_Ingredient,
    }

    const recipe_actions = {
        "Edit Recipe": Edit_Recipe,
        "Remove Recipe": Remove_Recipe,
    }

    const ingredients_data = active_menu.ingredients.map((ingredient) => {
        return {
            ...ingredient,
            quantity: active_menu.recipes.reduce((accumulator_one, recipe) => {
                return accumulator_one + recipe.ingredients.reduce((accumulator_two, ing) => {
                    if (ingredient.id == ing.id) return accumulator_two + ing.quantity;
                    return accumulator_two;
                }, 0);
            }, 0),
        }
    })

    const recipes_data = active_menu.recipes.map((recipe) => {
        return {
            ...recipe,
            ingredients: recipe.ingredients.map((ingredient) => {
                const found_ingredient = active_menu.ingredients.find((ing) => ing.id == ingredient.id)

                if (found_ingredient) return [
                    `${ingredient.quantity} ${found_ingredient.measurement}`,
                    found_ingredient.name,
                ]

                return ""
            }),
            };
    });

    return (
        <section
        className="container-col grow min-w-fit gap-4 p-4 overflow-scroll"
        >
            <form
            onSubmit={Edit_Menu}
            className="container-row"
            >
                <div className="container-row gap-4">
                    <input
                    type="text" placeholder="Menu Name" value={name_input}
                    onChange={(event) => Set_Name(event.target.value)}
                    className="p-2 rounded-lg shadow-small bg-mid-dark hover:bg-normal"
                    />

                    <button
                    type="submit"
                    className="icon-button p-2 rounded-lg shadow-small bg-accent hover:bg-accent-dark transition"
                    >
                        <Pen />
                    </button>
                </div>

                <button
                onClick={() => Remove_Menu(active_menu.id)}
                className="icon-button p-2 rounded-lg shadow-small bg-negative hover:bg-negative-dark"
                >
                    <Trash />
                </button>
            </form>

            <div
            className="container-col min-w-fit gap-4 p-4 rounded-lg shadow-medium hover:shadow-large bg-mid-dark"
            >
                <h3>Ingredients</h3>

                <Menu_Table data_list={ingredients_data} name="Ingredients" actions={ingredient_actions} />
            </div>

            <div
            className="container-col min-w-fit gap-4 p-4 rounded-lg shadow-medium hover:shadow-large bg-mid-dark"
            >
                <h3>Recipes (per pot)</h3>

                <Menu_Table data_list={recipes_data} name="Recipes" actions={recipe_actions} />
            </div>
        </section>
    )
}