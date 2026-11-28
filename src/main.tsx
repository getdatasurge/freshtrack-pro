import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { Theme } from "@astryxdesign/core/theme";
import { themes, defaultThemeSlug } from "./astryx-themes";

createRoot(document.getElementById("root")!).render(
  <Theme theme={themes[defaultThemeSlug]}>
    <App />
  </Theme>,
);
