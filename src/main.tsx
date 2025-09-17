import { ChakraProvider } from "@chakra-ui/react";
import React from "react";
import ReactDOM from "react-dom/client";
import HomePage from "./components/HomePage";
import LanguageProvider from "./providers/language/LanguageProvider";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <ChakraProvider>
      <LanguageProvider initialLanguage="en">
        <HomePage />
      </LanguageProvider>
    </ChakraProvider>
  </React.StrictMode>
);
