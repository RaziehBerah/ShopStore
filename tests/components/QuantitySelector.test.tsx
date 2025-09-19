import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import QuantitySelector from "../../src/components/QuantitySelector";
import { Product } from "../../src/entities";
import AllProviders from "../AllProviders";
import { db } from "../hooks/mockedData/db";

describe("QuantitySelector component", () => {
  const products: Product[] = [];
  const productsId = () => products.map((p) => p.id);
  beforeAll(() => {
    [1, 2].forEach(() => {
      const product = db.product.create();
      products.push(product);
    });
  });
  afterAll(() => {
    db.product.deleteMany({ where: { id: { in: productsId() } } });
  });

  const renderComponent = (product: Product) => {
    render(<QuantitySelector product={product} />, { wrapper: AllProviders });
    const user = userEvent.setup();
    const addBtn = screen.getByRole("button", { name: /mocked_addtocart/i });
    const plusBtn = () => screen.findByRole("button", { name: "+" });
    const minusBtn = () => screen.findByRole("button", { name: "-" });
    return { user, addBtn, plusBtn, minusBtn };
  };
  it("should render Add to Cart button for a product not in cart", async () => {
    const { addBtn, user, plusBtn, minusBtn } = renderComponent(products[0]);

    expect(addBtn).toBeInTheDocument();

    await user.click(addBtn);

    expect(await plusBtn()).toBeInTheDocument();
    expect(await minusBtn()).toBeInTheDocument();
    expect(screen.getByText("1")).toBeInTheDocument();
  });

  it("should increment and decrement quantity correctly", async () => {
    const { user, addBtn, plusBtn, minusBtn } = renderComponent(products[1]);

    await user.click(addBtn);

    await user.click(await plusBtn());
    expect(await screen.findByText("2")).toBeInTheDocument();

    await user.click(await minusBtn());
    expect(await screen.findByText("1")).toBeInTheDocument();

    await user.click(await minusBtn());
    expect(
      screen.getByRole("button", { name: /mocked_addtocart/i })
    ).toBeInTheDocument();
  });
});
