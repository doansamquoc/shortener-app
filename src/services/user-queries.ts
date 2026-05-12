import { queryOptions } from "@tanstack/react-query";

export const userListQueryOptions = queryOptions({
  queryKey: ["users"],
  queryFn: () => fetch("https://dummyjson.com/users").then((res) => res.json()),
});
