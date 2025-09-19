import { useAuth0 } from "@auth0/auth0-react";
import { Badge, HStack, Spinner } from "@chakra-ui/react";
import LoginButton from "./LoginButton";
import LogoutButton from "./LogoutButton";

const AuthState = () => {
  const { isLoading, isAuthenticated, user } = useAuth0();
  if (isLoading) return <Spinner aria-label="loading" />;
  if (!isAuthenticated) return <LoginButton />;
  return (
    <HStack spacing={3}>
      <Badge textTransform="none">{user?.name}</Badge>
      <LogoutButton />
    </HStack>
  );
};

export default AuthState;
