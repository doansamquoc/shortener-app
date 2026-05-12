import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useMutation } from "@tanstack/react-query";
import { createFileRoute, redirect } from "@tanstack/react-router";
import { useForm } from "@tanstack/react-form";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useState } from "react";
import { Spinner } from "@/components/ui/spinner";
import { urlApi } from "@/apis/url-api";
import { useAuthStore } from "@/store/auth-store";

export const Route = createFileRoute("/")({
  beforeLoad: () => {
    const { isAuthenticated } = useAuthStore.getState();
    if (isAuthenticated) {
      throw redirect({ to: "/dashboard" });
    }
  },
  component: RouteComponent,
});

function RouteComponent() {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState<any>();

  const mutation = useMutation({
    mutationFn: urlApi.create,
    onSuccess: (data) => {
      setOpen(true);
      setData(data.data);
    },
    onError: (error) => {
      console.log(error);
      form.setFieldMeta("url", (prev) => ({
        ...prev,
        errorMap: {
          ...prev.errorMap,
          onChange: error.message,
        },
      }));
    },
  });

  const form = useForm({
    defaultValues: {
      url: "",
      title: "",
      shortCode: "",
    },
    onSubmit: async ({ value }) => {
      const payload = {
        actualUrl: value.url,
        title: value.title?.length >= 2 ? value.title : null,
        shortCode: value.shortCode.length >= 2 ? value.shortCode : null,
      };
      mutation.mutate(payload);
    },
  });

  return (
    <>
      <form
        className="p-4 gap-2 flex flex-col max-w-xl mx-auto"
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          form.handleSubmit();
        }}
      >
        <form.Field
          name="url"
          children={(field) => (
            <div>
              <Input
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                placeholder="Enter a link to shorten..."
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
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Shorten URL Successfully</AlertDialogTitle>
            <AlertDialogDescription>Đây là link rút gọn của bạn:</AlertDialogDescription>
          </AlertDialogHeader>
          <div className="py-4">
            <Input readOnly value={data?.shortenedUrl || ""} />
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel>Close</AlertDialogCancel>
            <Button onClick={() => navigator.clipboard.writeText(data?.shortenedUrl)}>Copy Link</Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
