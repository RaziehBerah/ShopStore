import { useAuth0 } from "@auth0/auth0-react";
import { Button } from "@chakra-ui/react";
import { FaUser } from "react-icons/fa";
import useLanguage from "../hooks/useLanguage";

const LoginButton = () => {
  const { getLabel } = useLanguage();
  const { loginWithRedirect } = useAuth0();
  return (
    <Button
      aria-label="login-button"
      onClick={() => {
        loginWithRedirect();
      }}
      leftIcon={<FaUser />}
    >
      {getLabel("logIn")}
    </Button>
  );
};

export default LoginButton;
