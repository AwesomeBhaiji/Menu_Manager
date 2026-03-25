// React
import { useState } from "react";

// Components
import Create_Menu_Form from "./components/Add_Menu_Form"
import Menus_List from "./components/Menus_List";
import Upsert_Ingredient_Form from "./components/Upsert_Ingredient_Form";
import Dropdown_Menu from "./components/Dropdown_Menu";
import Main_Section from "./components/Main_Section";

// Icons
import { MenuIcon } from "lucide-react";

// Provider
import Provider from "./Provider";
import Upsert_Recipe_Form from "./components/Upsert_Recipe_Form";

function App() {
  // ANCHOR Sidebars
  const [left_sidebar, Set_Left_Sidebar] = useState(true);
  
  function Toggle_Left_Sidebar() {
    Set_Left_Sidebar(current => !current);
  }

  const [right_sidebar, Set_Right_Sidebar] = useState(true);
  function Toggle_Right_Sidebar() {
    Set_Right_Sidebar(current => !current);
  }
  
  // ANCHOR UI
  return (
    <Provider>
      <div className="w-full overflow-x-auto bg-dark">
        <div className="container-col relative min-w-max min-h-screen">
          <header className="container-row sticky top-0 left-0 z-50 w-screen my-4 h-20">
            <MenuIcon onClick={Toggle_Left_Sidebar} className="size-16 p-4 rounded-r-lg hover:scale-110 transition-transform shadow-small bg-mid-dark" />

            <MenuIcon onClick={Toggle_Right_Sidebar} className="size-16 p-4 rounded-l-lg hover:scale-110 transition-transform shadow-small bg-mid-dark" />
          </header>

          <main
          className="flex justify-between grow w-full bg-dark"
          >
            {left_sidebar && (
              <section className="container-col min-w-fit w-1/4 gap-4 p-4 rounded-tr-lg shadow-large bg-mid-dark">
                <Create_Menu_Form />

                <Menus_List/>
              </section>
            )}

            <Main_Section />

            {right_sidebar && (
              <section className="container-col min-w-fit w-1/4 gap-4 p-4 rounded-tl-lg shadow-large bg-mid-dark">
                <Upsert_Ingredient_Form />
                <Upsert_Recipe_Form />
              </section>
            )}

            <Dropdown_Menu />
          </main>
        </div>
      </div>
    </Provider>
  )
}

export default App