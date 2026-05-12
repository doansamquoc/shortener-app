import { useAuthStore } from "@/store/auth-store";
import { createRootRoute, Link, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/router-devtools";

export const Route = createRootRoute({
  component: () => {
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
    return (
      <>
        <header className="p-4 flex">
          <Link to="/">SHORTENER</Link>
          {isAuthenticated ? (
            <Link to="/dashboard" className="ml-auto">
              Dashboard
            </Link>
          ) : (
            <Link to="/auth/login" className="ml-auto">
              Login
            </Link>
          )}
        </header>
        <Outlet />
        <TanStackRouterDevtools />
      </>
    );
  },
});
