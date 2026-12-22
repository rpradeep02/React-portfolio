import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Layout from "./pages/Layout";
import Home from "./pages/Home";
import WritingList from "./pages/WritingList";
import NotFound from "./pages/NotFound";

// Pages that render Markdown load on demand, so the home page does not pay for
// the Markdown library.
const lazyPage = (load) => async () => ({ Component: (await load()).default });

// Every path is served index.html (see the rewrite in vercel.json).
const router = createBrowserRouter([
  {
    element: <Layout />,
    // Blank screen while a page opened directly is still loading.
    hydrateFallbackElement: <div className='min-h-[100svh] bg-primary' />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/work/:slug", lazy: lazyPage(() => import("./pages/CaseStudy")) },
      { path: "/writing", element: <WritingList /> },
      { path: "/writing/:slug", lazy: lazyPage(() => import("./pages/WritingPost")) },
      // Not linked from anywhere until its recordings are ready.
      { path: "/crm-demo", lazy: lazyPage(() => import("./pages/CrmDemo")) },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

const App = () => <RouterProvider router={router} />;

export default App;
