import { render, screen } from "@testing-library/react";
import AdminHomePage from "../../src/pages/AdminHomePage";
import AllProviders from "../AllProviders";


vi.mock("@auth0/auth0-react", () => ({
  withAuthenticationRequired: vi.fn((component) => component),
}));

describe("AdminHomePage", () => {
  
  it("should render correct properties", () => {
    render(<AdminHomePage />, { wrapper: AllProviders });
    const adminHeading = screen.getByRole("heading", {
      name: /mocked_welcomeAdmin/i,
    });
    const adminArea = screen.getByText(/mocked_adminAreaDescription/i);
    const productsList = screen.getByRole("link", { name: /mocked_products/i });
    const newProduct = screen.getByRole("link", { name: /mocked_newproduct/i });

    expect(adminHeading).toBeInTheDocument();
    expect(adminArea).toBeInTheDocument();
    expect(productsList).toHaveAttribute("href", "/admin/products");
    expect(newProduct).toHaveAttribute("href", "/admin/newProduct");
  });
});
