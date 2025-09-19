import { useAuth0 } from "@auth0/auth0-react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import LogoutButton from "../../src/components/LogoutButton";
import AllProviders from "../AllProviders";
import { mockedAuthState } from "../utilities";

describe("LogOutButton", () => {
  it("should render the button and call logout when user click on it", async () => {
    mockedAuthState();
    render(<LogoutButton />, { wrapper: AllProviders });
    const user = userEvent.setup();
    const logoutButton = screen.getByRole("button", { name: /logout/i });
    expect(logoutButton).toBeInTheDocument();
    await user.click(logoutButton);
    const { logout } = useAuth0();
    expect(logout).toHaveBeenCalledWith({
      logoutParams: { returnTo: window.location.origin },
    });
  });
});
