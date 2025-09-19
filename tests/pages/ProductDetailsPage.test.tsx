import { render, screen } from "@testing-library/react";
import { vi } from "vitest";
import AllProviders from "../AllProviders";
import { db } from "../hooks/mockedData/db";

describe("ProductDetailsPage", () => {
  let product = db.product.create();

  afterAll(() => {
    db.product.delete({ where: { id: { equals: product.id } } });
  });

  const renderProductPageWithMock = async (mockReturn: any) => {
    vi.resetModules();
    vi.doMock("../../src/hooks/useProduct", () => ({
      default: () => mockReturn,
    }));

    const ProductDetailsPage = (
      await import("../../src/pages/ProductDetailsPage")
    ).default;
    return render(<ProductDetailsPage />, { wrapper: AllProviders });
  };

  it("renders product details when data is available", async () => {
    await renderProductPageWithMock({
      data: product,
      isLoading: false,
      error: null,
    });
    expect(
      screen.getByRole("heading", { name: product.name })
    ).toBeInTheDocument();
    expect(
      screen.getByText(`$${product.price.toFixed(2)}`)
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /mocked_addtocart/i })
    ).toBeInTheDocument();
  });

  it("renders loading state", async () => {
    await renderProductPageWithMock({
      data: null,
      isLoading: true,
      error: null,
    });
    expect(screen.getByLabelText(/loading/i)).toBeInTheDocument();
  });

  it("renders empty state when no data", async () => {
    await renderProductPageWithMock({
      data: null,
      isLoading: false,
      error: null,
    });
    expect(
      screen.getByText(/mocked_productdetailspageerror/i)
    ).toBeInTheDocument();
  });

  it("renders error state", async () => {
    await renderProductPageWithMock({
      data: null,
      isLoading: false,
      error: new Error("Something went wrong"),
    });
    expect(screen.getByText(/something went wrong/i)).toBeInTheDocument();
  });
});
