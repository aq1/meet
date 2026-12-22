import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { PlusIcon } from "lucide-react";
import { useState } from "react";
import { createRoomServerFn } from "@/apps/rooms/functions/create-room";
import { Button } from "@/components/ui/button";
import { m } from "@/paraglide/messages";

export const Route = createFileRoute("/_public/")({
  component: IndexPage,
});

const NOTES = [
  {
    glyph: "♪",
    className: "left-[12%] top-[18%] text-rose-400 -rotate-12",
    delay: "0s",
  },
  {
    glyph: "♫",
    className: "right-[14%] top-[22%] text-sky-400 rotate-6",
    delay: "0.6s",
  },
  {
    glyph: "♩",
    className: "left-[20%] bottom-[20%] text-amber-400 rotate-12",
    delay: "1.2s",
  },
  {
    glyph: "♬",
    className: "right-[18%] bottom-[16%] text-emerald-400 -rotate-6",
    delay: "1.8s",
  },
];

const KEY_COLORS = [
  "hover:bg-rose-300",
  "hover:bg-orange-300",
  "hover:bg-amber-300",
  "hover:bg-lime-300",
  "hover:bg-emerald-300",
  "hover:bg-sky-300",
  "hover:bg-violet-300",
];

const WHITE_KEYS = Array.from({ length: 14 }, (_, i) => i);
const BLACK_KEY_AFTER = new Set([0, 1, 3, 4, 5, 7, 8, 10, 11, 12]);

function IndexPage() {
  const { user } = Route.useRouteContext();
  const loggedIn = Boolean(user && !user.isAnonymous);

  return (
    <main className="relative flex min-h-svh flex-col items-center justify-center gap-8 overflow-hidden bg-[radial-gradient(circle_at_20%_20%,var(--color-rose-100),transparent_40%),radial-gradient(circle_at_80%_80%,var(--color-sky-100),transparent_40%)] px-4 dark:bg-none">
      {NOTES.map(({ glyph, className, delay }) => (
        <span
          key={glyph}
          aria-hidden
          className={`pointer-events-none absolute animate-bounce select-none text-5xl ${className}`}
          style={{ animationDuration: "3s", animationDelay: delay }}
        >
          {glyph}
        </span>
      ))}
      <h1 className="-rotate-2 font-bold text-5xl tracking-tight">
        {m.app_name()}
      </h1>
      <Piano />
      {loggedIn ? (
        <div className="flex gap-2">
          <CreateRoomButton />
          <Button render={<Link to="/dashboard" />} variant="outline">
            {m.home_profile()}
          </Button>
        </div>
      ) : (
        <Button render={<Link to="/login" />}>{m.home_log_in()}</Button>
      )}
    </main>
  );
}

function Piano() {
  return (
    <div
      aria-hidden
      className="relative flex rotate-1 rounded-lg border-2 border-foreground/80 bg-foreground/80 p-1 shadow-[4px_4px_0_0] shadow-foreground/20"
    >
      {WHITE_KEYS.map((i) => (
        <div key={i} className="relative">
          <div
            className={`h-24 w-7 rounded-b-md border border-foreground/20 bg-white transition-colors duration-150 sm:w-8 ${KEY_COLORS[i % KEY_COLORS.length]}`}
          />
          {BLACK_KEY_AFTER.has(i) && (
            <div className="absolute top-0 -right-2 z-10 h-14 w-4 rounded-b-sm bg-neutral-900 transition-colors duration-150 hover:bg-violet-500" />
          )}
        </div>
      ))}
    </div>
  );
}

function CreateRoomButton() {
  const createRoomFn = useServerFn(createRoomServerFn);
  const [pending, setPending] = useState(false);

  const createRoom = async () => {
    setPending(true);
    try {
      await createRoomFn();
    } finally {
      setPending(false);
    }
  };

  return (
    <Button onClick={createRoom} loading={pending}>
      <PlusIcon />
      {m.create_room()}
    </Button>
  );
}
