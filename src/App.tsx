import { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/lib/query-client";
import PageLoader from "@/components/shared/PageLoader";

// Every route is lazy-loaded so a visit to /home never pulls in the admin
// dashboard's bundle. Pages are stubbed in Module 1 and get real content in
// their dedicated feature modules.
const HomePage = lazy(() => import("@/pages/home/HomePage"));
const NotFoundPage = lazy(() => import("@/pages/shared/NotFoundPage"));

/**
 * Root application component. Wires up global providers (React Query),
 * client-side routing, and the top-level Suspense boundary used while
 * lazy route chunks load.
 */
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
