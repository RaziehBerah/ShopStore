import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook } from "@testing-library/react";
import axios from "axios";
import { ReactNode } from "react";
import toast from "react-hot-toast";
import { describe, expect, it, vi } from "vitest";
import { useDeleteProduct } from "../../src/hooks/useDeleteProduct";

vi.mock("axios");
vi.mock("react-hot-toast", () => ({
  default: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

const mockedAxios = vi.mocked(axios, true);
const mockedToast = vi.mocked(toast, true);

describe("useDeleteProduct", () => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  const invalidateSpy = vi.spyOn(queryClient, "invalidateQueries" as any);

  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );

  it("calls axios.delete, toast.success and invalidateQueries on success", async () => {
    mockedAxios.delete.mockResolvedValue({});

    const { result } = renderHook(() => useDeleteProduct(), { wrapper });

    await result.current.mutateAsync(123);

    expect(mockedAxios.delete).toHaveBeenCalledWith("/products/123");
    expect(mockedToast.success).toHaveBeenCalledWith(
      "MOCKED_productUpdateSuccess"
    );
    expect(invalidateSpy).toHaveBeenCalledWith({ queryKey: ["products"] });
  });

  it("calls toast.error on failure", async () => {
    const error = new Error("fail");
    mockedAxios.delete.mockRejectedValueOnce(error);

    const { result } = renderHook(() => useDeleteProduct(), { wrapper });

    await result.current.mutateAsync(123).catch(() => {});

    expect(mockedToast.error).toHaveBeenCalledWith(
      "MOCKED_productUpdateError: fail"
    );
    expect(invalidateSpy).not.toHaveBeenCalled();
  });
});
