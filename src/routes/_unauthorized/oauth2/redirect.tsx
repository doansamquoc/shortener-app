import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { useMutation } from "@tanstack/react-query";
import { Spinner } from "@/components/ui/spinner";
import { useAuthStore } from "@/store/auth-store";
import { authApi } from "@/apis/auth-api";

export const Route = createFileRoute("/_unauthorized/oauth2/redirect")({
  validateSearch: (search: Record<string, unknown>) => {
    return {
      code: search.code as string,
      error: search.error as string,
    };
  },
  component: RouteComponent,
});

function RouteComponent() {
  const { code: code, error } = Route.useSearch();
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);
  const isCalled = useRef(false);

  const { mutate, isPending } = useMutation({
    mutationFn: authApi.exchangeToken,
    onSuccess: (data) => {
      setAuth(data.data.accessToken, data.message);
      navigate({ to: "/" });
    },
    onError: () => navigate({ to: "/auth/login" }),
  });

  useEffect(() => {
    if (code && !isCalled.current) {
      isCalled.current = true;
      mutate(code);
    }
  }, [code]);

  return (
    <div>
      <Spinner />
    </div>
  );
}
