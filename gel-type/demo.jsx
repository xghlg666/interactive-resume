import {createRoot} from "react-dom/client";
import GelType from "./components/ui/smoothui/gel-type";
createRoot(document.getElementById("gelTitle") ?? document.querySelector("main")).render(<GelType text="FRONTEND" palette={["#F8E600","#8E86E8","#FF5FA2","#FFA8D0"]}/>);

