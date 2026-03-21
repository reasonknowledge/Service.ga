

import * as React from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  type PanInfo,
} from "motion/react";
import { SquareArrowOutUpRight } from "lucide-react";

function cn(...classes: Array<string | undefined | null | false>) {
  return classes.filter(Boolean).join(" ");
}

const createSpringTransition = (stiffness: number, damping: number) => ({
  type: "spring" as const,
  stiffness,
  damping,
});

const DRAG_CONSTRAINTS = { left: 0, right: 0 } as const;

export type CardStackItem = {
  id: string | number;
  title: string;
  description?: string;
  imageSrc?: string;
  href?: string;
};

export type CardStackProps<T extends CardStackItem> = {
  items: T[];
  initialIndex?: number;
  maxVisible?: number;
  cardWidth?: number;
  cardHeight?: number;
  overlap?: number;
  spreadDeg?: number;
  perspectivePx?: number;
  depthPx?: number;
  tiltXDeg?: number;
  activeLiftPx?: number;
  activeScale?: number;
  inactiveScale?: number;
  springStiffness?: number;
  springDamping?: number;
  loop?: boolean;
  autoAdvance?: boolean;
  intervalMs?: number;
  pauseOnHover?: boolean;
  showDots?: boolean;
  className?: string;
  onChangeIndex?: (index: number, item: T) => void;
  renderCard?: (item: T, state: { active: boolean }) => React.ReactNode;
};

function wrapIndex(n: number, len: number) {
  if (len <= 0) return 0;
  return ((n % len) + len) % len;
}

function signedOffset(i: number, active: number, len: number, loop: boolean) {
  const raw = i - active;
  if (!loop || len <= 1) return raw;
  const alt = raw > 0 ? raw - len : raw + len;
  return Math.abs(alt) < Math.abs(raw) ? alt : raw;
}

type StackCardProps<T extends CardStackItem> = {
  item: T;
  index: number;
  isActive: boolean;
  cardWidth: number;
  cardHeight: number;
  x: number;
  y: number;
  z: number;
  lift: number;
  rotateX: number;
  rotateZ: number;
  scale: number;
  zIndex: number;
  reduceMotion: boolean | null;
  springTransition: { type: "spring"; stiffness: number; damping: number };
  handleDragEnd: (
    e: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => void;
  onSelect: (index: number) => void;
  renderCard?: (item: T, state: { active: boolean }) => React.ReactNode;
};

const StackCard = React.memo(function StackCard<T extends CardStackItem>({
  item,
  index,
  isActive,
  cardWidth,
  cardHeight,
  x,
  y,
  z,
  lift,
  rotateX,
  rotateZ,
  scale,
  zIndex,
  reduceMotion,
  springTransition,
  handleDragEnd,
  onSelect,
  renderCard,
}: StackCardProps<T>) {
  const handleClick = React.useCallback(() => {
    onSelect(index);
  }, [onSelect, index]);

  return (
    <motion.div
      className={cn(
        "absolute bottom-0 rounded-2xl border-4 border-black/10 dark:border-white/10 overflow-hidden shadow-xl",
        "will-change-transform select-none",
        isActive ? "cursor-grab active:cursor-grabbing" : "cursor-pointer",
      )}
      style={{
        width: cardWidth,
        height: cardHeight,
        zIndex,
        transformStyle: "preserve-3d",
      }}
      initial={
        reduceMotion
          ? false
          : {
              opacity: 0,
              y: y + 40,
              x,
              rotateZ,
              rotateX,
              scale,
            }
      }
      animate={{
        opacity: 1,
        x,
        y: y + lift,
        rotateZ,
        rotateX,
        scale,
      }}
      transition={springTransition}
      onClick={handleClick}
      drag={isActive ? "x" : false}
      dragConstraints={isActive ? DRAG_CONSTRAINTS : undefined}
      dragElastic={isActive ? 0.18 : undefined}
      onDragEnd={isActive ? handleDragEnd : undefined}
    >
      <div
        className="h-full w-full"
        style={{
          transform: `translateZ(${z}px)`,
          transformStyle: "preserve-3d",
        }}
      >
        {renderCard ? (
          renderCard(item, { active: isActive })
        ) : (
          <DefaultFanCard item={item} active={isActive} />
        )}
      </div>
    </motion.div>
  );
}) as <T extends CardStackItem>(props: StackCardProps<T>) => React.ReactElement;

const DefaultFanCard = React.memo(function DefaultFanCard({
  item,
}: {
  item: CardStackItem;
  active: boolean;
}) {
  return (
    <div className="relative h-full w-full">
      <div className="absolute inset-0">
        {item.imageSrc ? (
          <img
            src={item.imageSrc}
            alt={item.title}
            className="h-full w-full object-cover"
            draggable={false}
            loading="eager"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-secondary text-sm text-muted-foreground">
            No image
          </div>
        )}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
      <div className="relative z-10 flex h-full flex-col justify-end p-5">
        <div className="truncate text-lg font-semibold text-white">
          {item.title}
        </div>
        {item.description ? (
          <div className="mt-1 line-clamp-2 text-sm text-white/80">
            {item.description}
          </div>
        ) : null}
      </div>
    </div>
  );
});

export function CardStack<T extends CardStackItem>({
  items,
  initialIndex = 0,
  maxVisible = 7,
  cardWidth = 520,
  cardHeight = 320,
  overlap = 0.48,
  spreadDeg = 48,
  perspectivePx = 1100,
  depthPx = 140,
  tiltXDeg = 12,
  activeLiftPx = 22,
  activeScale = 1.03,
  inactiveScale = 0.94,
  springStiffness = 280,
  springDamping = 28,
  loop = true,
  autoAdvance = false,
  intervalMs = 2800,
  pauseOnHover = true,
  showDots = true,
  className,
  onChangeIndex,
  renderCard,
}: CardStackProps<T>) {
  const reduceMotion = useReducedMotion();
  const len = items.length;

  const [active, setActive] = React.useState(() =>
    wrapIndex(initialIndex, len),
  );
  const [hovering, setHovering] = React.useState(false);

  React.useEffect(() => {
    setActive((a) => wrapIndex(a, len));
  }, [len]);

  React.useEffect(() => {
    if (!len) return;
    onChangeIndex?.(active, items[active]!);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  const { maxOffset, cardSpacing, stepDeg } = React.useMemo(
    () => ({
      maxOffset: Math.max(0, Math.floor(maxVisible / 2)),
      cardSpacing: Math.max(10, Math.round(cardWidth * (1 - overlap))),
      stepDeg:
        Math.floor(maxVisible / 2) > 0
          ? spreadDeg / Math.floor(maxVisible / 2)
          : 0,
    }),
    [maxVisible, cardWidth, overlap, spreadDeg],
  );

  const springTransition = React.useMemo(
    () => createSpringTransition(springStiffness, springDamping),
    [springStiffness, springDamping],
  );

  const prev = React.useCallback(() => {
    if (!len) return;
    setActive((a) => (loop || a > 0 ? wrapIndex(a - 1, len) : a));
  }, [loop, len]);

  const next = React.useCallback(() => {
    if (!len) return;
    setActive((a) => (loop || a < len - 1 ? wrapIndex(a + 1, len) : a));
  }, [loop, len]);

  const onKeyDown = React.useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    },
    [prev, next],
  );

  const handleDragEnd = React.useCallback(
    (_e: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      if (reduceMotion) return;
      const travel = info.offset.x;
      const v = info.velocity.x;
      const threshold = Math.min(160, cardWidth * 0.22);
      if (travel > threshold || v > 650) prev();
      else if (travel < -threshold || v < -650) next();
    },
    [reduceMotion, cardWidth, prev, next],
  );

  React.useEffect(() => {
    if (!autoAdvance) return;
    if (reduceMotion) return;
    if (!len) return;
    if (pauseOnHover && hovering) return;

    const id = window.setInterval(
      () => {
        setActive((a) => (loop || a < len - 1 ? wrapIndex(a + 1, len) : a));
      },
      Math.max(700, intervalMs),
    );

    return () => window.clearInterval(id);
  }, [
    autoAdvance,
    intervalMs,
    hovering,
    pauseOnHover,
    reduceMotion,
    len,
    loop,
  ]);

  if (!len) return null;

  const activeItem = items[active]!;

  return (
    <div
      className={cn("w-full", className)}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <div
        className="relative overflow-hidden w-svw"
        style={{ height: Math.max(380, cardHeight + 80) }}
        tabIndex={0}
        onKeyDown={onKeyDown}
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-6 mx-auto h-48 w-[70%] rounded-full bg-black/5 blur-3xl dark:bg-white/5"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-40 w-[76%] rounded-full bg-black/10 blur-3xl dark:bg-black/30"
          aria-hidden="true"
        />

        <div
          className="absolute inset-0 flex items-end justify-center"
          style={{ perspective: `${perspectivePx}px` }}
        >
          <AnimatePresence initial={false}>
            {items.map((item, i) => {
              const off = signedOffset(i, active, len, loop);
              const abs = Math.abs(off);
              const visible = abs <= maxOffset;
              if (!visible) return null;

              const rotateZ = off * stepDeg;
              const x = off * cardSpacing;
              const y = abs * 10;
              const z = -abs * depthPx;
              const isActive = off === 0;
              const scale = isActive ? activeScale : inactiveScale;
              const lift = isActive ? -activeLiftPx : 0;
              const rotateX = isActive ? 0 : tiltXDeg;
              const zIndex = 100 - abs;

              return (
                <StackCard
                  key={item.id}
                  item={item}
                  index={i}
                  isActive={isActive}
                  cardWidth={cardWidth}
                  cardHeight={cardHeight}
                  x={x}
                  y={y}
                  z={z}
                  lift={lift}
                  rotateX={rotateX}
                  rotateZ={rotateZ}
                  scale={scale}
                  zIndex={zIndex}
                  reduceMotion={reduceMotion}
                  springTransition={springTransition}
                  handleDragEnd={handleDragEnd}
                  onSelect={setActive}
                  renderCard={renderCard}
                />
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Dots navigation */}
      {showDots ? (
        <div className="mt-6 flex items-center justify-center gap-3">
          <div className="flex items-center gap-2">
            {items.map((it, idx) => {
              const on = idx === active;
              return (
                <button
                  key={it.id}
                  onClick={() => setActive(idx)}
                  className={cn(
                    "h-2 w-2 rounded-full transition",
                    on
                      ? "bg-foreground"
                      : "bg-foreground/30 hover:bg-foreground/50",
                  )}
                  aria-label={`Go to ${it.title}`}
                />
              );
            })}
          </div>

          {/* ✅ Remplace Link de Next.js par un simple <a> */}
          {activeItem.href ? (
            <a
              href={activeItem.href}
              target="_blank"
              rel="noreferrer"
              className="text-muted-foreground hover:text-foreground transition"
              aria-label="Open link"
            >
              <SquareArrowOutUpRight className="h-4 w-4" />
            </a>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
