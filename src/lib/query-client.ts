import { QueryClient } from "@tanstack/react-query";

/**
 * Single shared QueryClient. Defaults favour a snappy UI (data treated as
 * fresh for 30s to avoid refetch waterfalls on route changes) while still
 * refetching on window focus for anything older than that.
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30 * 1000,
      retry: 1,
      refetchOnWindowFocus: true,
    },
    mutations: {
      retry: 0,
    },
  },
});
