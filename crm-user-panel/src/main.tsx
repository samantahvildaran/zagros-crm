import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";

import "@fontsource-variable/plus-jakarta-sans/index.css";
import "@fontsource-variable/plus-jakarta-sans/wght-italic.css";
import "@fontsource-variable/noto-sans-arabic/index.css";
import "./style/css/icon-fonts.css";
import "lucide-static/font/lucide.css";
import "@fortawesome/fontawesome-free/css/fontawesome.min.css";
import "@fortawesome/fontawesome-free/css/brands.min.css";

// Load order: vendor CSS, its theme file, then style.css (which overrides both).
import "flatpickr/dist/flatpickr.min.css";
import "./style/css/date-range-picker.css";
import "./style/css/style.css";
import "./style/css/custom.css";
import "./utils/preline";

import { base_path } from "./environment";
import LayoutSync from "./providers/LayoutSync";
import AuthSync from "./providers/AuthSync";
import { initPersianRuntime } from "./i18n/faRuntime";
import { store } from "./redux/store";
import DynamicTitle from "./routes/dynamicTitle";
import ALLRoutes from "./routes/router";

initPersianRuntime();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter basename={base_path}>
        <AuthSync />
        <LayoutSync />
        <ALLRoutes />
        <DynamicTitle />
      </BrowserRouter>
    </Provider>
  </StrictMode>
);
