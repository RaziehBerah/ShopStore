import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import LanguageSelector from "../../src/components/LanguageSelector";
import AllProviders from "../AllProviders";
describe("LanguageSelector", () => {
  const languages = [
    { code: "en", label: "English" },
    { code: "fa", label: "فارسی" },
  ];
  const renderComponent = () => {
    render(<LanguageSelector />, { wrapper: AllProviders });
    const initialButton = screen.getByRole("button", { name: "English" });
    const user = userEvent.setup();
    return { initialButton, user };
  };
  it("should render a list of languages", async () => {
    const { initialButton, user } = renderComponent();
    await user.click(initialButton);
    for (const lang of languages) {
      expect(
        await screen.findByRole("menuitem", { name: lang.label })
      ).toBeInTheDocument();
    }
  });
  it("should render فارسی as the buttonLabel if the user change the language", async () => {
    const { initialButton, user } = renderComponent();
    await user.click(initialButton);
    const persianItem = await screen.findByRole("menuitem", { name: "فارسی" });
    await user.click(persianItem);

    expect(
      await screen.findByRole("button", { name: "فارسی" })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /english/i })
    ).not.toBeInTheDocument();
  });
});
