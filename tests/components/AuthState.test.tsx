import { render, screen } from "@testing-library/react";
import AuthState from "../../src/components/AuthState";
import AllProviders from "../AllProviders";
import { mockedAuthState } from "../utilities";

describe("AuthState", () => {
  it("should render a spinner while data is loading", () => {
    mockedAuthState({
      user: undefined,
      isAuthenticated: false,
      isLoading: true,
    });
    render(<AuthState />, { wrapper: AllProviders });

    expect(screen.getByLabelText(/loading/i)).toBeInTheDocument();
  });
  it("should render login component if the user isnt authenticated", () => {
    mockedAuthState({
      user: undefined,
      isAuthenticated: false,
      isLoading: false,
    });
    render(<AuthState />, { wrapper: AllProviders });
    expect(screen.getByRole("button", { name: /login/i })).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /logout/i })
    ).not.toBeInTheDocument();
  });
  it("should render the username and logout button if the user is authenticated", () => {
    mockedAuthState({
      user: { name: "razieh" },
      isAuthenticated: true,
      isLoading: false,
    });
    render(<AuthState />, { wrapper: AllProviders });
    expect(screen.getByText(/razieh/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /logout/i })).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /login/i })
    ).not.toBeInTheDocument();
  });
});
