import { PropsWithChildren } from "react";
import LanguageProvider from "../src/providers/language/LanguageProvider";

const AllProviders = ({ children }: PropsWithChildren) => {
  return <LanguageProvider initialLanguage="en">{children}</LanguageProvider>;
};

export default AllProviders;
