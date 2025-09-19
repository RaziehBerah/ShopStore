import "@testing-library/jest-dom/vitest"
import React from "react";
import { server } from "./hooks/mockedData/server";


beforeAll(()=>server.listen())
afterEach(()=>server.resetHandlers())
afterAll(()=>server.close())

vi.mock("@auth0/auth0-react")

vi.mock("../src/hooks/useLanguage", () => {
  return {
    default: () => {
      const [currentLanguage, setCurrentLanguage] = React.useState("en");

      return {
        currentLanguage,
        changeLanguage: (lang: "en" | "fa") => setCurrentLanguage(lang),
        getLabel: (id: string) => `MOCKED_${id}`,
      };
    },
  };
});

window.HTMLElement.prototype.scrollTo = function() {};

