import { setLogLevel as setComponentsLogLevel } from "@livekit/components-react";
import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { LogLevel, setLogLevel } from "livekit-client";
import { getUser } from "@/apps/auth/functions/get-user";
import { AnchoredToastProvider, ToastProvider } from "@/components/ui/toast";
import { m } from "@/paraglide/messages";
import { getLocale } from "@/paraglide/runtime";
import appCss from "../styles.css?url";

setLogLevel(LogLevel.warn);
setComponentsLogLevel("warn");

export const Route = createRootRoute({
  beforeLoad: async () => {
    return { user: await getUser() };
  },
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        name: "theme-color",
        content: "#0f0f0f",
      },
      {
        title: m.app_name(),
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "manifest", href: "/manifest.json" },
    ],
    scripts: [
      {
        children: "window.TONE_SILENCE_LOGGING = true",
      },
    ],
  }),
  shellComponent: RootDocument,
  notFoundComponent: () => <p>{m.not_found()}</p>,
});

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang={getLocale()} className="dark">
      <head>
        <HeadContent />
      </head>
      <body className="relative">
        <div className="relative isolate flex min-h-svh flex-col">
          <ToastProvider>
            <AnchoredToastProvider>
              <main>{children}</main>
            </AnchoredToastProvider>
          </ToastProvider>
        </div>
        <Scripts />
      </body>
    </html>
  );
}
