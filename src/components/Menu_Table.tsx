import { useContext } from "react";
import { Dropdown_Menu_Context } from "../contexts/Dropdown_Menu_Context";
import Cell_Renderer from "./Cell_Renderer";

interface menu_table_props {
    data_list: object[];
    name: string;
    actions: object;
}

export default function Menu_Table(props: menu_table_props) {
    const { Show_Dropdown_Menu } = useContext(Dropdown_Menu_Context);
    
    if (props.data_list.length == 0) {
        return (
            <h4>No {props.name}</h4>
        );
    }

    const data_keys = props.data_list.map(data => (Object.keys(data)))[0];
    const data_values = props.data_list.map(data => (Object.values(data)));
    
    return (
        <div
        className="container-col p-2 rounded-lg text-left inset-shadow-large bg-dark"
        >
            <table
            className="overflow-scroll"
            >
                <thead>
                    <tr>
                        {data_keys.slice(1).map((key) => (
                            <th className="w-1/4 px-2 whitespace-pre-wrap" key={key}>{key.replaceAll("_", " ")}</th>
                        ))}
                    </tr>
                </thead>

                <tbody>
                    {data_values.map((values) => ( 
                        <tr
                        key={values[0] as string}
                        onClick={(event) => Show_Dropdown_Menu(event, props.actions, values[0] as string)}
                        className="hover:bg-mid-dark"
                        >
                            {values.slice(1).map((value, index) => (
                                <td className="max-w-lg px-2 overflow-hidden text-ellipsis whitespace-pre-wrap" key={index}>
                                    <Cell_Renderer value={value} />
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}