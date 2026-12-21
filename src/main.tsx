import { createRoot } from "react-dom/client";
import { App } from "./app/App";
import "./styles/site.css";
import "./styles/docs.css";
import { installRouter } from "./router/router";
installRouter();
createRoot(document.getElementById("root")!).render(<App />);
