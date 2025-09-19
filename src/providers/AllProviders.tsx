import { ChakraProvider } from "@chakra-ui/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { PropsWithChildren } from "react";
import AuthProvider from "./AuthProvider";
import LanguageProvider from "./language/LanguageProvider";
const queryClient = new QueryClient();
const AllProviders = ({ children }: PropsWithChildren) => {
  return (
    <AuthProvider>
      <ChakraProvider>
        <QueryClientProvider client={queryClient}>
          <LanguageProvider initialLanguage="en">{children}</LanguageProvider>
        </QueryClientProvider>
      </ChakraProvider>
    </AuthProvider>
  );
};

export default AllProviders;
