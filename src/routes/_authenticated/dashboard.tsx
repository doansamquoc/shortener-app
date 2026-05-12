import { queryClient } from "@/query-client";
import { urlListQueryOptions } from "@/services/url-queries";
import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated/dashboard")({
  loader: () => queryClient.ensureQueryData(urlListQueryOptions),

  component: RouteComponent,
});

function RouteComponent() {
  const { data: urls } = useSuspenseQuery(urlListQueryOptions);
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Shortener Links</h1>
      <ul className="space-y-2">
        {urls.data.content.map((url: any) => (
          <li key={url.id} className="p-3 border rounded shadow-sm">
            <p className="font-semibold">{url.title || "Không có tiêu đề"}</p>
            <p className="text-sm text-blue-500">{url.actualUrl}</p>
            <code className="text-xs bg-gray-100 p-1">Code: {url.shortCode}</code>
          </li>
        ))}
      </ul>
    </div>
  );
}
