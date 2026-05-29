import { PayPalScriptProvider } from "@paypal/react-paypal-js";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./store/store.js";
import { Toaster } from "./components/ui/toaster.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Provider store={store}>
      <PayPalScriptProvider
  options={{
    clientId: "AXxfogp-hAu2Crhc6jaylwfrM7P-jpQUFx29x1UjQNkoOChUFESJ43aOAcFcAgEVRLhabnnhjs37Ckfs",
  }}
>
  <App />
</PayPalScriptProvider>
      <Toaster />
    </Provider>
  </BrowserRouter>
);
