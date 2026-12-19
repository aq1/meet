import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import WaveSurfer from "wavesurfer.js";
import { Button } from "@/components/ui/button";

export type AudioPlayerSyncT = { action: "play" | "pause"; time: number };

type AudioPlayerT = {
  url: string;
  volume?: number;
  sync?: AudioPlayerSyncT | null;
  onControl?: (state: AudioPlayerSyncT) => void;
};

const formatTime = (seconds: number) => {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
};

export const AudioPlayer = ({
  url,
  volume = 100,
  sync,
  onControl,
}: AudioPlayerT) => {
  const waveRef = useRef<HTMLDivElement>(null);
  const wsRef = useRef<WaveSurfer | null>(null);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const volumeRef = useRef(volume);

  const control = (state: AudioPlayerSyncT) => {
    if (onControl) {
      onControl(state);
      return;
    }
    const ws = wsRef.current;
    if (!ws) {
      return;
    }
    ws.setTime(state.time);
    if (state.action === "play") {
      ws.play().catch(() => {});
    } else {
      ws.pause();
    }
  };
  const controlRef = useRef(control);
  controlRef.current = control;

  useEffect(() => {
    volumeRef.current = volume;
    wsRef.current?.setVolume(volume / 100);
  }, [volume]);

  useEffect(() => {
    const ws = wsRef.current;
    if (sync === undefined || !ready || !ws) {
      return;
    }
    if (!sync) {
      ws.pause();
      return;
    }
    ws.setTime(sync.time);
    if (sync.action === "play") {
      ws.play().catch(() => {});
    } else {
      ws.pause();
    }
  }, [sync, ready]);

  useEffect(() => {
    const container = waveRef.current;
    if (!container) {
      return;
    }

    setReady(false);
    const ws = WaveSurfer.create({
      container,
      url,
      height: 40,
      waveColor: "rgba(148, 163, 184, 0.55)",
      progressColor: getComputedStyle(container).color,
      cursorWidth: 0,
      barWidth: 3,
      barGap: 2,
      barRadius: 3,
      normalize: true,
      dragToSeek: true,
    });
    ws.setVolume(volumeRef.current / 100);
    ws.on("ready", (d) => {
      setDuration(d);
      setReady(true);
    });
    ws.on("timeupdate", setCurrentTime);
    ws.on("play", () => setPlaying(true));
    ws.on("pause", () => setPlaying(false));
    ws.on("finish", () => setPlaying(false));
    ws.on("interaction", (time) => {
      controlRef.current({ action: "play", time });
    });
    wsRef.current = ws;

    return () => {
      wsRef.current?.destroy();
      wsRef.current = null;
    };
  }, [url]);

  return (
    <div className="flex w-full items-center gap-3 rounded-xl bg-transparent px-3 py-2">
      <Button
        type="button"
        size="icon"
        className="size-9 shrink-0 rounded-full"
        disabled={!ready}
        onClick={() => {
          const ws = wsRef.current;
          if (!ws) {
            return;
          }
          control({
            action: ws.isPlaying() ? "pause" : "play",
            time: ws.getCurrentTime(),
          });
        }}
      >
        {playing ? (
          <Pause className="size-4 fill-current" />
        ) : (
          <Play className="size-4 fill-current" />
        )}
      </Button>
      <div className="relative min-w-0 flex-1">
        <div ref={waveRef} className="w-full cursor-pointer text-primary" />
        {!ready && (
          <div className="absolute inset-0 animate-pulse rounded-md bg-muted" />
        )}
      </div>
      <span className="w-10 shrink-0 text-right text-xs tabular-nums text-muted-foreground">
        {formatTime(playing || currentTime > 0 ? currentTime : duration)}
      </span>
    </div>
  );
};
