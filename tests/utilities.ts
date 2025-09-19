import { useAuth0, User } from "@auth0/auth0-react"

type AuthState={
    user:User | undefined,
    isAuthenticated:boolean,
    isLoading:boolean
}

export const mockedAuthState=(authState:AuthState)=>{
    vi.mocked(useAuth0).mockReturnValue({
        ...authState,
        getAccessTokenSilently: vi.fn(),
        getIdTokenClaims: vi.fn(),
        loginWithRedirect: vi.fn(),
        loginWithPopup: vi.fn(),
        logout: vi.fn(),
        handleRedirectCallback: vi.fn(),
        getAccessTokenWithPopup:vi.fn(),
        error: undefined
    })
}