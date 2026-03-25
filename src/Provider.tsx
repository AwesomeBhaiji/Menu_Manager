import type { ReactNode } from "react";
import { Context_Menu_Provider } from "./contexts/Dropdown_Menu_Context";
import { Menus_Provider } from "./contexts/Menus_Context";

export default function Provider({ children }: { children: ReactNode }) {
    return (
        <Context_Menu_Provider>
            <Menus_Provider>
                {children}
            </Menus_Provider>
        </Context_Menu_Provider>
    )
}