import { useContext } from "react";
import { Dropdown_Menu_Context } from "../contexts/Dropdown_Menu_Context";

export default function Dropdown_Menu() {
    const { dropdown_menu } = useContext(Dropdown_Menu_Context);

    const names = Object.keys(dropdown_menu.actions);
    const functions = Object.values<Function>(dropdown_menu.actions);

    return (
        <>
            {dropdown_menu.active && (
                <div
                style={{left: dropdown_menu.x, top: dropdown_menu.y}}
                className="absolute container-col items-center gap-2 p-1 rounded-lg shadow-medium bg-mid-light z-50"
                >
                    {names.map((name, index) => (
                        <button
                        key={crypto.randomUUID()}
                        onClick={() => functions[index](dropdown_menu.parameter)}
                        className="py-1 px-2 w-full text-sm rounded-lg hover:shadow-small hover:bg-light"
                        >
                            {name}
                        </button>
                    ))}
                </div>
            )}
        </>
    )
}