import {
  createRouter as createTanStackRouter,
  ErrorComponent,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect } from "react";
import { captureException } from "@/lib/sentry/capture-exception";
import { instrumentRouter } from "@/lib/sentry/instrument-router";
import { routeTree } from "./routeTree.gen";

function DefaultErrorComponent({ error }: ErrorComponentProps) {
  useEffect(() => {
    captureException(error);
  }, [error]);
  return <ErrorComponent error={error} />;
}

export function getRouter() {
  const router = createTanStackRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreload: "intent",
    defaultPreloadStaleTime: 0,
    defaultErrorComponent: DefaultErrorComponent,
  });

  instrumentRouter(router);

  return router;
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
