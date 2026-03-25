import { useContext, useEffect, useState } from "react";
import { Menus_Context } from "../contexts/Menus_Context";
import { measurements } from "../data";
import { ChevronUp } from "lucide-react";

export default function Upsert_Ingredient_Form() {
    const { active_menu, active_ingredient, Upsert_Ingredient } = useContext(Menus_Context);

    const [hide_form, Set_Hidden] = useState(false);

    // Input fields
    const [name_input, Set_Name] = useState("");
    const [measurement_input, Set_Measurement] = useState("");

    useEffect(() => {
        Set_Name(active_ingredient?.name || "");
        Set_Measurement(active_ingredient?.measurement || "");
    }, [active_ingredient?.id]);

    if (!active_menu) return;

    function Submit_Form(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        Upsert_Ingredient({
            "id": active_ingredient?.id || crypto.randomUUID(),
            "name": name_input,
            "quantity": 0,
            "measurement": measurement_input,
        });

        Set_Name("");
        Set_Measurement("");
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
                    <h3>{active_ingredient ? "Edit" : "Add"} Ingredient</h3>
                    <h4 className="text-muted">{active_menu ? "Adding to " + active_menu.name : "Select a menu"}</h4>
                </div>

                <button
                    type="button" onClick={() => Set_Hidden(!hide_form)}
                    className="icon-button p-1 rounded-lg shadow-small bg-mid-light"
                >
                    <ChevronUp className={`${hide_form ? "rotate-180" : "rotate-0"}`} />
                </button>
            </div>

            {!hide_form && (
                <>
                    <label className="w-full">
                        Ingredient Name

                        <input
                            type="text" value={name_input} onChange={(event) => Set_Name(event.target.value)} required
                            className="p-1 w-full rounded-lg shadow-small bg-mid-light hover:bg-light"
                        />
                    </label>

                    <label className="w-full">
                        Ingredient Measurement

                        <select
                            value={measurement_input} onChange={(event) => Set_Measurement(event.target.value)} required
                            className="p-1 w-full rounded-lg text-center shadow-small bg-mid-light hover:bg-light"
                        >
                            <option value="" disabled>Select a measurement</option>

                            {Object.entries(measurements).map((measurement) =>
                                <option key={measurement[0]} value={measurement[0]}>{measurement[1]}</option>
                            )}
                        </select>
                    </label>

                    <button
                        type="submit" disabled={!active_menu}
                        className="p-1 w-full rounded-lg shadow-small bg-accent hover:bg-accent-dark"
                    >
                        {active_ingredient ? "Edit" : "Add"} Ingredient
                    </button>
                </>
            )}
        </form>
    )
}