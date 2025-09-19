import { useAuth0, User } from "@auth0/auth0-react"

type AuthState={
    user:User | undefined,
    isAuthenticated:boolean,
    isLoading:boolean
}

export const mockedAuthState=(authState?: Partial<AuthState>)=>{
    vi.mocked(useAuth0).mockReturnValue({
        user: authState?.user ?? undefined,
        isAuthenticated: authState?.isAuthenticated ?? false,
        isLoading: authState?.isLoading ?? false,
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