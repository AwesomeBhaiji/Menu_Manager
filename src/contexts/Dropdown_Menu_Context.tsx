import { createContext, useState, type ReactNode } from "react";

function Use_Dropdown_Menu() {
    const [dropdown_menu, Set_Dropdown_Menu] = useState({
        active: false,
        x: 0,
        y: 0,
        actions: {},
        parameter: "",
    });
  
    function Show_Dropdown_Menu(event: React.MouseEvent, actions: object, parameter: string) {
        setTimeout(() => {
            Set_Dropdown_Menu({
                active: true,
                x: event.screenX,
                y: event.screenY,
                actions: actions,
                parameter: parameter,
            });
        }, 0);
    }

    function Hide_Dropdown_Menu() {
        Set_Dropdown_Menu((current) => ({...current, active: false}));
    }

    return {
        dropdown_menu,
        Show_Dropdown_Menu,
        Hide_Dropdown_Menu,
    }
}

export const Dropdown_Menu_Context = createContext<ReturnType<typeof Use_Dropdown_Menu>>({} as ReturnType<typeof Use_Dropdown_Menu>);

export const Context_Menu_Provider = ({ children }: { children: ReactNode }) => {
    const dropdown_logic = Use_Dropdown_Menu();
    const { dropdown_menu, Hide_Dropdown_Menu } = dropdown_logic;

    return (
        <Dropdown_Menu_Context.Provider value={dropdown_logic}>
            <div
                onClick={() => {
                    if (dropdown_menu.active) Hide_Dropdown_Menu();
                }}
            >
                {children}
            </div>
        </Dropdown_Menu_Context.Provider>
    );
};