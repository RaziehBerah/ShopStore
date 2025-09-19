import {
  render,
  screen,
  waitForElementToBeRemoved,
  within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";

import { Product } from "../../src/entities";
import AllProviders from "../AllProviders";

import ProductsList from "../../src/components/ProductList";
import { db } from "../hooks/mockedData/db";
import { server } from "../hooks/mockedData/server";
import { SimulateDelay, SimulateError } from "../utilities";

describe("ProductsList component", () => {
  const products: Product[] = [];
  const productsId = () => products.map((p) => p.id);
  beforeAll(() => {
    [1, 2, 3, 4].forEach(() => {
      const product = db.product.create();
      products.push(product);
    });
  });
  afterAll(() => {
    db.product.deleteMany({ where: { id: { in: productsId() } } });
  });
  it("should show loading message while products are being fetched", async () => {
    SimulateDelay("/products");
    render(<ProductsList />, { wrapper: AllProviders });

    expect(screen.getByText(/MOCKED_productloading/i)).toBeInTheDocument();
  });
  it("should show error message while there is a problem", async () => {
    SimulateError("/products");
    render(<ProductsList />, { wrapper: AllProviders });
    await waitForElementToBeRemoved(() =>
      screen.queryByText(/MOCKED_productloading/i)
    );
    expect(screen.getByText(/error/i)).toBeInTheDocument();
  });
  it("should return a specific error if there is no data", async () => {
    server.use(http.get("/products", () => HttpResponse.json([])));
    render(<ProductsList />, { wrapper: AllProviders });
    await waitForElementToBeRemoved(() =>
      screen.queryByText(/MOCKED_productloading/i)
    );
    expect(
      screen.getByText(/MOCKED_productfetchingerror/i)
    ).toBeInTheDocument();
  });
  it("should render a table with proper products", async () => {
    render(<ProductsList />, { wrapper: AllProviders });
    await waitForElementToBeRemoved(() =>
      screen.queryByText(/MOCKED_productloading/i)
    );
    const bodyRows = screen.getAllByRole("row").slice(1, -1); // skip header & footer
    expect(bodyRows.length).toBe(products.length);
  });
  it("should render each product with name, price and quantity selector", async () => {
    render(<ProductsList />, { wrapper: AllProviders });

    await waitForElementToBeRemoved(() =>
      screen.queryByText(/MOCKED_productloading/i)
    );

    const bodyRows = screen.getAllByRole("row").slice(1, -1);

    expect(bodyRows.length).toBe(products.length);

    bodyRows.forEach((row, i) => {
      const product = products[i];
      const link = within(row).getByRole("link", { name: product.name });
      expect(link).toHaveAttribute("href", `/products/${product.id}`);

      expect(
        within(row).getByText(new RegExp(`\\$${product.price.toFixed(2)}`))
      ).toBeInTheDocument();

      expect(
        within(row).getByRole("button", { name: /mocked_addtocart/i })
      ).toBeInTheDocument();
    });
  });
  it("should update total price when products are added to cart", async () => {
    render(<ProductsList />, { wrapper: AllProviders });
    const user = userEvent.setup();

    await waitForElementToBeRemoved(() =>
      screen.queryByText(/MOCKED_productloading/i)
    );

    const bodyRows = screen.getAllByRole("row").slice(1, -1); // skip header/footer

    const firstProduct = products[0];
    const secondProduct = products[1];

    const firstAddBtn = within(bodyRows[0]).getByRole("button");
    const secondAddBtn = within(bodyRows[1]).getByRole("button");

    await user.click(firstAddBtn);
    await user.click(secondAddBtn);

    const expectedTotal = firstProduct.price + secondProduct.price;

    expect(
      screen.getByText(`$${expectedTotal.toFixed(2)}`)
    ).toBeInTheDocument();
  });
});
