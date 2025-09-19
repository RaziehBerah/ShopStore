import { useAuth0 } from "@auth0/auth0-react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AllProviders from "../AllProviders";
import LoginButton from "../../src/components/LoginButton";
import { mockedAuthState } from "../utilities";



describe("LogInButton", () => {
  it("should render the button and call loginwithdirect when user click on it", async () => {
    mockedAuthState();
    render(<LoginButton />, { wrapper: AllProviders });
    const user = userEvent.setup();
    const loginButton = screen.getByRole("button", { name: /login/i });
    expect(loginButton).toBeInTheDocument();
    await user.click(loginButton);
    const { loginWithRedirect } = useAuth0();
    expect(loginWithRedirect).toHaveBeenCalled();
  });
});
