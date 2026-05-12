import { urlApi } from "@/apis/url-api";
import { queryOptions } from "@tanstack/react-query";

export const urlListQueryOptions = queryOptions({
  queryKey: ["urls"],
  queryFn: () => urlApi.getUrls(),
});
