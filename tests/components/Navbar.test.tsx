import { render, screen } from "@testing-library/react";
import Navbar from "../../src/components/Navbar";
import AllProviders from "../AllProviders";
import { mockedAuthState } from "../utilities";
vi.mock("/src/store", () => ({
  default: vi.fn((selector) =>
    selector({
      cartItems: [
        { product: { id: 1, name: "Product 1" }, quantity: 2 },
        { product: { id: 2, name: "Product 2" }, quantity: 1 },
      ],
    })
  ),
}));
beforeEach(() => {
  mockedAuthState();
  render(<Navbar />, { wrapper: AllProviders });
});
describe("Navbar", () => {
  it("should render correct links", () => {
    const links = screen.getAllByRole("link");
    const productsLink = screen.getByRole("link", { name: /mocked_products/i });
    const adminLink = screen.getByRole("link", { name: /mocked_admin/i });

    expect(links[0]).toHaveAttribute("href", "/");
    expect(productsLink).toHaveAttribute("href", "/products");
    expect(adminLink).toHaveAttribute("href", "/admin");
  });
  it("should render the correct quantity of product", () => {
    expect(screen.getByText("3")).toBeInTheDocument();
  });
  it("should render correct child components", () => {
    expect(screen.getByRole("button", { name: /en/i })).toBeInTheDocument(); //languageSelector(we set "en" as the initial language in our mock)
    expect(
      screen.getByRole("button", { name: /login|logout/i })
    ).toBeInTheDocument(); //AuthState
  });
});
