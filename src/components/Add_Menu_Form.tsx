import { useContext, useState } from "react";
import { Menus_Context } from "../contexts/Menus_Context";

export default function Create_Menu_Form() {
    const { Upsert_Menu } = useContext(Menus_Context);

    const [name_input, Set_Name] = useState("");

    function Add_Menu(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!name_input.trim()) return;

        Upsert_Menu({
            id: crypto.randomUUID(),
            name: name_input,
            ingredients: [],
            recipes: [],
        });
        Set_Name("");
    }

    return (
        <form
        onSubmit={Add_Menu}
        className="container-col items-center gap-4 p-2 rounded-lg shadow-medium hover:shadow-larger bg-normal"
        >
            <input
            type="text" placeholder="New Menu Name" value={name_input}
            onChange={(event) => Set_Name(event.target.value)}
            className="p-1 w-full rounded-lg text-center shadow-small bg-mid-light hover:bg-light"
            />

            <button
            type="submit"
            className="p-1 w-full rounded-lg shadow-small bg-accent hover:bg-accent-dark"
            >
                Create Menu
            </button>
        </form>
    )
}