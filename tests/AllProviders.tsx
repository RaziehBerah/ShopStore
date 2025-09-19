import { PropsWithChildren } from "react";
import { MemoryRouter } from "react-router-dom";
import LanguageProvider from "../src/providers/language/LanguageProvider";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const AllProviders = ({ children }: PropsWithChildren) => {

  return (
    <MemoryRouter>
      <LanguageProvider initialLanguage="en">
   {children}
        </LanguageProvider>
    </MemoryRouter>
  );
};

export default AllProviders;
