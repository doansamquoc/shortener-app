import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_unauthorized/auth/register")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/_unauthorized/auth/register"!</div>;
}
