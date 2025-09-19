import { ChakraProvider } from "@chakra-ui/react";
import { PropsWithChildren } from "react";
import AuthProvider from "./AuthProvider";
import LanguageProvider from "./language/LanguageProvider";

const AllProviders = ({ children }: PropsWithChildren) => {
  return (
    <AuthProvider>
      <ChakraProvider>
        <LanguageProvider initialLanguage="en">{children}</LanguageProvider>
      </ChakraProvider>
    </AuthProvider>
  );
};

export default AllProviders;
