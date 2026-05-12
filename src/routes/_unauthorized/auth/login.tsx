import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { useForm } from "@tanstack/react-form";
import { useMutation } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_unauthorized/auth/login")({
  component: RouteComponent,
});

function RouteComponent() {
  const mutation = useMutation({});
  const form = useForm({
    defaultValues: {
      identifier: "",
      password: "",
    },
  });
  return (
    <div className="p-4 gap-2 flex flex-col max-w-xl mx-auto">
      <Button asChild>
        <a href="http://localhost:8080/oauth2/authorization/google">Login with Google</a>
      </Button>
      <hr />
      <form
        className="flex flex-col gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          form.handleSubmit();
        }}
      >
        <form.Field
          name="identifier"
          children={(field) => (
            <div>
              <Input
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                placeholder="Enter username or email to login..."
                type="url"
                required
              />
              {field.state.meta.errors ? <em className="text-red-500 text-sm">{field.state.meta.errors.join(",")}</em> : null}
            </div>
          )}
        />
        <form.Field
          name="password"
          children={(field) => (
            <div>
              <Input
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                placeholder="Enter password..."
                type="url"
                required
              />
              {field.state.meta.errors ? <em className="text-red-500 text-sm">{field.state.meta.errors.join(",")}</em> : null}
            </div>
          )}
        />
        <Button type="submit" disabled={mutation.isPending}>
          {mutation.isPending ? <Spinner /> : "Shorten URL"}
        </Button>
      </form>
    </div>
  );
}
