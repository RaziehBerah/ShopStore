import {
  render,
  screen,
  waitForElementToBeRemoved,
  within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import { Product } from "../../src/entities";
import AdminProductsListPage from "../../src/pages/AdminProductsListPage";
import AllProviders from "../AllProviders";
import { db } from "../hooks/mockedData/db";
import { server } from "../hooks/mockedData/server";
import { SimulateDelay, SimulateError } from "../utilities";

vi.mock("@auth0/auth0-react", () => ({
  withAuthenticationRequired: vi.fn((component) => component),
}));
window.confirm = vi.fn(() => true);

const deletProduct = { mutate: vi.fn() };
vi.mock("../../src/hooks/useDeleteProduct", async () => ({
  useDeleteProduct: () => deletProduct,
}));
describe("AdminProductListPage", () => {
  const products: Product[] = [];
  const productsId = () => products.map((p) => p.id);
  beforeAll(() => {
    [1, 2, 3].forEach(() => {
      const product = db.product.create();
      products.push(product);
    });
  });
  afterAll(() =>
    db.product.deleteMany({ where: { id: { in: productsId() } } })
  );
  const renderComponent = () => {
    render(<AdminProductsListPage />, { wrapper: AllProviders });
    const loadingCheck = () => screen.queryByText(/mocked_productloading/i);
    const newProductButton = () =>
      screen.getByRole("link", { name: /mocked_newproduct/i });
    const user = userEvent.setup();

    return { loadingCheck, newProductButton, user };
  };

  it("should render a loading message while data is loading", () => {
    SimulateDelay("/products");
    renderComponent();

    expect(screen.getByText(/mocked_productloading/i)).toBeInTheDocument();
  });

  it("should render an error message while there is a problem", async () => {
    SimulateError("/products");
    const { loadingCheck } = renderComponent();

    await waitForElementToBeRemoved(loadingCheck);

    expect(screen.getByText(/error/i)).toBeInTheDocument();
  });

  it("should render a message if there is no products", async () => {
    server.use(http.get("/products", () => HttpResponse.json([])));
    const { loadingCheck } = renderComponent();

    await waitForElementToBeRemoved(loadingCheck);

    expect(
      screen.getByText(/mocked_productfetchingerror/i)
    ).toBeInTheDocument();
  });
  it("should render productdetails on a table", async () => {
    const { loadingCheck, newProductButton } = renderComponent();
    await waitForElementToBeRemoved(loadingCheck);

    expect(newProductButton()).toHaveAttribute("href", "/admin/newProduct");

    const bodyRows = screen.getAllByRole("row").slice(1);
    expect(bodyRows.length).toBe(products.length);

    bodyRows.forEach((row, i) => {
      const product = products[i];

      const editButton = within(row).getByRole("button", {
        name: /mocked_edit/i,
      });
      const editLink = editButton.closest("a");
      const deleteButton = within(row).getByRole("button", {
        name: /mocked_delete/i,
      });

      expect(editLink).toHaveAttribute("href", `/admin/products/${product.id}`);
      expect(deleteButton).toBeInTheDocument();
      expect(within(row).getByText(product.name)).toBeInTheDocument();
      expect(
        within(row).getByText(new RegExp(`\\$${product.price.toFixed(2)}`))
      ).toBeInTheDocument();
    });
  });
  it("should call delete mutation when clicking delete button and confirming", async () => {
    const { user, loadingCheck } = renderComponent();
    await waitForElementToBeRemoved(loadingCheck);

    const bodyRows = await screen.findAllByRole("row");
    const firstRow = bodyRows[1];

    const deleteButton = within(firstRow).getByRole("button", {
      name: /mocked_delete/i,
    });

    await user.click(deleteButton);

    expect(deletProduct.mutate).toHaveBeenCalledWith(products[0].id);

    expect(window.confirm).toHaveBeenCalledWith(
      `MOCKED_deleteConfirm ${products[0].name}?`
    );
  });
});
