import { Menus_Context } from "../contexts/Menus_Context";
import { useContext } from "react";
import { Trash } from "lucide-react";

export default function Menus_List() {
    const { menus, active_menu, Edit_Menu, Remove_Menu } = useContext(Menus_Context);

    const sorted_menus = menus.sort();

    return (
        <div
            className="container-col gap-4 p-2 rounded-lg overflow-auto shadow-medium hover:shadow-large bg-normal"
        >
            {sorted_menus.map(menu => (
                <div
                    key={menu.id}
                    className="container-row"
                >
                    <button
                        onClick={() => Edit_Menu(menu)}
                        className={`
                            basis-9/12 p-1 rounded-s-lg overflow-hidden text-ellipsis shadow-small
                            ${(active_menu?.id == menu.id) ? "bg-accent hover:bg-accent-dark" : "bg-mid-light hover:bg-light"}
                        `}
                    >
                        {menu.name}
                    </button>

                    <button
                        onClick={() => Remove_Menu(menu.id)}
                        className="icon-button basis-1/4 p-1 rounded-e-lg shadow-small bg-negative hover:bg-negative-dark"
                    >
                        <Trash />
                    </button>
                </div>
            ))}

            {menus.length === 0 && (
                <p
                    className="text-center p-1 rounded-lg shadow-small bg-mid-light"
                >
                    No todos
                </p>
            )}
        </div>
    )
}