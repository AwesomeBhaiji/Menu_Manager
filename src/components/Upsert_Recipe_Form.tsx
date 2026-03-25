import { useContext, useEffect, useState } from "react";
import { Menus_Context } from "../contexts/Menus_Context";
import { ChevronUp, Plus, Trash } from "lucide-react";

export default function Upsert_Recipe_Form() {
    const { active_menu, active_recipe, Upsert_Recipe } = useContext(Menus_Context);

    const [hide_form, Set_Hidden] = useState(false);

    // Input fields
    const [name_input, Set_Name] = useState("");
    const [ingredient_input, Set_Ingredient] = useState<string>("");
    const [selected_ingredients, Set_Selected_Ingredients] = useState<{id: string, quantity: number}[]>([]);
    const [filling_per_size, Set_Filling] = useState<{XSmall: number, Small: number, Medium: number, Big: number}>({
        XSmall: 0,
        Small: 0,
        Medium: 0,
        Big: 0,
    });

    useEffect(() => {
        Set_Name(active_recipe?.name || "");
        Set_Selected_Ingredients(active_recipe?.ingredients || []);
    }, [active_recipe?.id]);

    useEffect(() => {
        const unselected_ingredient = active_menu?.ingredients.find((ingredient) =>
            !selected_ingredients.some((selected) => selected.id === ingredient.id))?.id || "";

        Set_Ingredient(unselected_ingredient);

    }, [active_menu?.id, selected_ingredients.length]);
    
    if (!active_menu) return;

    function Modify_Quantity(value: number, i: number) {
        Set_Selected_Ingredients((current) => current.map((ingredient, index) => {
            if (index === i) {
                return {...ingredient, quantity: value}
            }

            return ingredient;
        }));
    }

    function Add_Ingredient() {
        if (!active_menu || !ingredient_input) return;
        const found_ingredient = active_menu?.ingredients.find((ingredient) => ingredient.id == ingredient_input);
        if (found_ingredient) Set_Selected_Ingredients((current) => [...current, {id: found_ingredient.id, quantity: 0}]);
    }

    function Remove_Ingredient(i: number) {
        Set_Selected_Ingredients((current) => current.filter((_, index) => index != i));
    }

    function Submit_Form(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        Upsert_Recipe({
            id: active_recipe?.id || crypto.randomUUID(),
            name: name_input,
            ingredients: selected_ingredients,
            filling_per_size: filling_per_size,
        });
        
        Set_Name("");
        Set_Ingredient("");
        Set_Selected_Ingredients([]);
    }

    return (
        <form
        onSubmit={Submit_Form}
        className="container-col items-center gap-4 p-2 rounded-lg shadow-medium hover:shadow-large bg-normal"
        >
            <div
            className="container-row w-full"
            >
                <div className="container-col">
                    <h3>{active_recipe ? "Edit" : "Add"} Recipe</h3>
                    <h4 className="text-muted">{active_menu ? "Adding to " + active_menu.name : "Select a menu"}</h4>
                </div>

                <button
                type="button" onClick={() => Set_Hidden(!hide_form)}
                className="icon-button p-1 rounded-lg shadow-small bg-mid-light"
                >
                    <ChevronUp className={`${hide_form ? "rotate-180" : "rotate-0"}`}/>
                </button>
            </div>

            {!hide_form && (
            <>
            <label className="w-full">
                Recipe Name
        
                <input
                type="text" value={name_input} onChange={(event) => Set_Name(event.target.value)} required
                className="w-full p-1 rounded-lg shadow-small bg-mid-light hover:bg-light"
                />
            </label>
            
            <label className="w-full">
                Recipe Ingredients

                <div className="container-row">
                    <select
                    value={ingredient_input} onChange={(event) => Set_Ingredient(event.target.value)}
                    className="basis-9/12 p-1 rounded-s-lg overflow-hidden text-ellipsis shadow-small bg-mid-light hover:bg-light"
                    >
                        <option value="" disabled>Select an ingredient</option>

                        {active_menu.ingredients.map((ingredient) => {
                            if (!selected_ingredients.some((selected) => selected.id === ingredient.id)) {
                                return <option key={ingredient.id} value={ingredient.id}>{ingredient.name}</option>
                            }
                            return null;
                        })}
                    </select>

                    <button
                    type="button" disabled={!ingredient_input}
                    onClick={() => Add_Ingredient()}
                    className="icon-button basis-1/4 p-1 rounded-e-lg shadow-small bg-accent hover:bg-accent-dark"
                    >
                        <Plus />
                    </button>
                </div>
            </label>

            {selected_ingredients.map((selected, index) => {
                const ingredient = active_menu.ingredients.find((ingredient) => ingredient.id === selected.id)
                if (ingredient) return (
                        <label
                        key={ingredient.id}
                        className="container-col w-full overflow-hidden text-ellipsis"
                        >
                            {ingredient.name}
                            
                            <div className="container-row gap-2">
                                <input
                                key={ingredient.id + ingredient.name} required
                                type="number" value={selected.quantity} onChange={(event) => Modify_Quantity(parseInt(event.target.value), index)}
                                className="basis-1/2 p-1 min-w-0 rounded-lg shadow-small bg-mid-light hover:bg-light"
                                />


                                <h4 className="basis-1/4">
                                    {ingredient.measurement}
                                </h4>

                                <button
                                type="button" onClick={() => Remove_Ingredient(index)}
                                className="icon-button basis-1/4 p-1 rounded-lg shadow-small bg-negative hover:bg-negative-dark"
                                >
                                    <Trash />
                                </button>
                            </div>
                        </label>
                )
            })}

            <fieldset className="container-col p-2 gap-2 rounded-lg w-full shadow-medium">
                <legend className="p-1 bg-normal">Filling Per Size</legend>

                <label className="container-row basis-1/4 gap-2">
                    Extra Small:
                    <input
                    type="number" value={filling_per_size.XSmall} onChange={(event) => Set_Filling((current) => {...current, XSmall: event.target.value})}
                    className="basis-2/4 p-1 rounded-lg shadow-small bg-mid-light hover:bg-light"
                    />
                </label>

                <label className="container-row basis-1/4 gap-2">
                    Small:
                    <input type="number" className="basis-2/4 p-1 rounded-lg shadow-small bg-mid-light hover:bg-light" />
                </label>

                <label className="container-row basis-1/4 gap-2">
                    Medium:
                    <input type="number" className="basis-2/4 p-1 rounded-lg shadow-small bg-mid-light hover:bg-light" />
                </label>

                <label className="container-row basis-1/4 gap-2">
                    Big:
                    <input type="number" className="basis-2/4 p-1 rounded-lg shadow-small bg-mid-light hover:bg-light" />
                </label>
            </fieldset>

            <button
            type="submit"
            className="p-1 w-full rounded-lg shadow-small bg-accent hover:bg-accent-dark"
            >
                {active_recipe ? "Edit" : "Add"} Recipe
            </button>
            </>
            )}
        </form>
    )
}