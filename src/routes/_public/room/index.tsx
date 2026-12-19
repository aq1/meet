import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_public/room/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/_public/room/"!</div>;
}
