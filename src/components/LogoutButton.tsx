import { useAuth0 } from "@auth0/auth0-react";
import { Button } from "@chakra-ui/react";
import { FaLock } from "react-icons/fa";
import useLanguage from "../hooks/useLanguage";

const LogoutButton = () => {
  const { getLabel } = useLanguage();
  const { logout } = useAuth0();
  return (
    <Button
      onClick={() =>
        logout({ logoutParams: { returnTo: window.location.origin } })
      }
      aria-label="logout-button"
      leftIcon={<FaLock />}
    >
      {getLabel("logOut")}
    </Button>
  );
};

export default LogoutButton;
