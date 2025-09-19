import {
  render,
  screen,
  waitForElementToBeRemoved,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ProductForm from "../../src/components/ProductForm";
import { Category, Product } from "../../src/entities";
import AllProviders from "../AllProviders";
import { db } from "../hooks/mockedData/db";
import { SimulateDelay, SimulateError } from "../utilities";

describe("ProductForm", () => {
  let category: Category;
  const onSubmit = vi.fn();

  beforeAll(() => {
    category = db.category.create();
  });

  afterAll(() => {
    db.category.delete({
      where: { id: { equals: category.id } },
    });
  });

  const renderComponent = async (product?: Product) => {
    render(<ProductForm product={product} onSubmit={onSubmit} />, {
      wrapper: AllProviders,
    });
    await waitForElementToBeRemoved(() => screen.queryByText(/loading/i));

    const nameInput = screen.getByLabelText(/MOCKED_name/i) as HTMLInputElement;
    const priceInput = screen.getByLabelText(
      /MOCKED_price/i
    ) as HTMLInputElement;
    const categorySelect = screen.getByLabelText(
      /MOCKED_category/i
    ) as HTMLSelectElement;
    const submitButton = screen.getByRole("button", { name: /MOCKED_submit/i });
    const user = userEvent.setup();

    return { nameInput, priceInput, categorySelect, submitButton, user };
  };
  it("should render a loading message if categories are fetching", () => {
    SimulateDelay("/categories");

    render(<ProductForm onSubmit={onSubmit} />, { wrapper: AllProviders });

    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });

  it("should render an error message if categories cannot be fetched", async () => {
    SimulateError("/categories");

    render(<ProductForm onSubmit={onSubmit} />, { wrapper: AllProviders });

    await waitForElementToBeRemoved(() => screen.queryByText(/loading/i));

    expect(
      screen.getByText(/mocked_productfetchingerror/i)
    ).toBeInTheDocument();
  });

  it("should renders form fields correctly", async () => {
    const { nameInput, priceInput, categorySelect, submitButton } =
      await renderComponent();

    expect(nameInput).toBeInTheDocument();
    expect(priceInput).toBeInTheDocument();
    expect(categorySelect).toBeInTheDocument();
    expect(submitButton).toBeInTheDocument();
  });

  it("should populates form fields when editing a product", async () => {
    const product: Product = {
      id: 1,
      name: "Bread",
      price: 10,
      categoryId: category.id,
    };

    const { nameInput, priceInput, categorySelect, submitButton } =
      await renderComponent(product);

    expect(nameInput.value).toBe(product.name);
    expect(priceInput.value).toBe(product.price.toString());
    expect(categorySelect.value).toBe(product.categoryId.toString());
  });

  it("submits the form with correct data", async () => {
    const { nameInput, priceInput, categorySelect, submitButton, user } =
      await renderComponent();

    await user.type(nameInput, "book");

    await user.type(priceInput, "100");

    const options = screen.getAllByRole("option") as HTMLOptionElement[];
    await user.selectOptions(categorySelect, options[1].value);

    await user.click(submitButton);

    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit.mock.calls[0][0]).toEqual({
      name: "book",
      price: 100,
      categoryId: Number(options[1].value),
    });
  });

  it("shouldnt be submited for empty fields", async () => {
    const { submitButton, user } = await renderComponent();
    await user.click(submitButton);
    expect(onSubmit).not.toHaveBeenCalled();
  });
  it("allows editing existing product and submits updated data", async () => {
    const product: Product = {
      id: 1,
      name: "Bread",
      price: 10,
      categoryId: category.id,
    };

    const { nameInput, priceInput, categorySelect, submitButton, user } =
      await renderComponent(product);

    expect(nameInput.value).toBe("Bread");
    expect(priceInput.value).toBe("10");
    expect(categorySelect.value).toBe(category.id.toString());

    await user.clear(nameInput);
    await user.type(nameInput, "Cake");

    await user.clear(priceInput);
    await user.type(priceInput, "20");

    const options = screen.getAllByRole("option") as HTMLOptionElement[];

    await user.selectOptions(categorySelect, options[1].value);

    await user.click(submitButton);

    expect(onSubmit).toHaveBeenCalled();
    expect(onSubmit.mock.calls[0][0]).toEqual({
      name: "Cake",
      price: 20,
      categoryId: Number(options[1].value),
    });
  });
});
