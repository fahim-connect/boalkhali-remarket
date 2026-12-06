/*
 * Visual feedback for "add to cart": a thumbnail that flies to the header cart
 * icon, a small pulse on the icon, and a toast. All of it is drawn on top of the
 * page (position: fixed, pointer-events: none), so it never moves the layout or
 * blocks clicks and scrolling. It uses the browser's built-in Web Animations API,
 * so no extra library is needed, and it is skipped when the user prefers reduced motion.
 */

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/** The cart icon that is currently on screen (the header has one at every width). */
function findCartTarget(): HTMLElement | null {
  const candidates = Array.from(document.querySelectorAll<HTMLElement>("[data-cart-target]"));
  return (
    candidates.find((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    }) ?? null
  );
}

function pulseCart(target: HTMLElement) {
  target.animate(
    [
      { transform: "scale(1) rotate(0deg)" },
      { transform: "scale(1.28) rotate(-10deg)", offset: 0.35 },
      { transform: "scale(0.94) rotate(4deg)", offset: 0.7 },
      { transform: "scale(1) rotate(0deg)" },
    ],
    { duration: 450, easing: "ease-out" }
  );
}

/** Flies a thumbnail from `from` (usually the button that was clicked) to the cart icon. */
export function flyToCart(from: HTMLElement, imageSrc: string) {
  if (typeof document === "undefined" || prefersReducedMotion()) return;
  const target = findCartTarget();
  if (!target || !from.animate) return;

  const small = window.innerWidth < 640;
  const size = small ? 44 : 64;
  const a = from.getBoundingClientRect();
  const b = target.getBoundingClientRect();
  const sx = a.left + a.width / 2;
  const sy = a.top + a.height / 2;
  const dx = b.left + b.width / 2 - sx;
  const dy = b.top + b.height / 2 - sy;
  const lift = Math.min(110, Math.abs(dy) * 0.3 + 36); // gentle arc instead of a straight line

  const fly = document.createElement("div");
  fly.setAttribute("aria-hidden", "true");
  Object.assign(fly.style, {
    position: "fixed",
    left: `${sx - size / 2}px`,
    top: `${sy - size / 2}px`,
    width: `${size}px`,
    height: `${size}px`,
    borderRadius: "16px",
    border: "2px solid #fff",
    boxShadow: "0 10px 28px rgba(17,66,50,0.35)",
    backgroundColor: "#e2e8f0",
    backgroundImage: `url("${imageSrc.replace(/"/g, "%22")}")`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    zIndex: "9999",
    pointerEvents: "none",
    willChange: "transform, opacity",
  } as Partial<CSSStyleDeclaration>);
  document.body.appendChild(fly);

  const animation = fly.animate(
    [
      { transform: "translate(0px, 0px) scale(1)", opacity: 1, offset: 0 },
      {
        transform: `translate(${dx * 0.45}px, ${dy * 0.45 - lift}px) scale(0.85)`,
        opacity: 1,
        offset: 0.45,
      },
      { transform: `translate(${dx}px, ${dy}px) scale(0.2)`, opacity: 0.4, offset: 1 },
    ],
    { duration: small ? 600 : 800, easing: "cubic-bezier(0.4, 0, 0.2, 1)", fill: "forwards" }
  );

  let finished = false;
  const done = () => {
    if (finished) return;
    finished = true;
    fly.remove();
    pulseCart(target);
  };
  animation.onfinish = done;
  animation.oncancel = done;
}

/* ----------------------------------- toast ---------------------------------- */

// Styled inline on purpose: Tailwind only scans src/app and src/components, so class
// names written in this file would never make it into the stylesheet.

let toastRoot: HTMLDivElement | null = null;
let toastTimer: number | undefined;

function getToastRoot(): HTMLDivElement {
  if (toastRoot && document.body.contains(toastRoot)) return toastRoot;
  const root = document.createElement("div");
  // Announced politely to screen readers; never blocks taps or scrolling
  root.setAttribute("role", "status");
  root.setAttribute("aria-live", "polite");
  Object.assign(root.style, {
    position: "fixed",
    left: "0",
    right: "0",
    zIndex: "9998",
    display: "flex",
    justifyContent: "center",
    padding: "0 16px",
    pointerEvents: "none",
  } as Partial<CSSStyleDeclaration>);
  document.body.appendChild(root);
  toastRoot = root;
  return root;
}

export function showCartToast(opts: { message: string; actionLabel?: string; onAction?: () => void }) {
  if (typeof document === "undefined") return;
  const root = getToastRoot();
  window.clearTimeout(toastTimer);
  root.replaceChildren();
  // Above the phone's bottom bar on small screens, near the bottom edge on larger ones
  root.style.bottom = window.innerWidth < 768 ? "calc(env(safe-area-inset-bottom, 0px) + 76px)" : "24px";

  const pill = document.createElement("div");
  Object.assign(pill.style, {
    // Taps pass through the message to whatever is underneath; only the action button is tappable
    pointerEvents: "none",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    maxWidth: "100%",
    padding: "8px 8px 8px 10px",
    borderRadius: "9999px",
    background: "#114232",
    color: "#fff",
    fontSize: "14px",
    fontWeight: "600",
    lineHeight: "1.4",
    boxShadow: "0 12px 30px rgba(17,66,50,0.35)",
  } as Partial<CSSStyleDeclaration>);

  const tick = document.createElement("span");
  tick.setAttribute("aria-hidden", "true");
  tick.textContent = "✓";
  Object.assign(tick.style, {
    width: "24px",
    height: "24px",
    flexShrink: "0",
    borderRadius: "9999px",
    background: "#22c55e",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "12px",
    fontWeight: "700",
  } as Partial<CSSStyleDeclaration>);

  const text = document.createElement("span");
  text.textContent = opts.message;
  text.style.minWidth = "0";

  pill.append(tick, text);

  if (opts.actionLabel && opts.onAction) {
    const action = document.createElement("button");
    action.type = "button";
    action.textContent = opts.actionLabel;
    Object.assign(action.style, {
      pointerEvents: "auto",
      flexShrink: "0",
      border: "0",
      cursor: "pointer",
      color: "#fff",
      background: "rgba(255,255,255,0.15)",
      borderRadius: "9999px",
      padding: "6px 12px",
      fontSize: "12px",
      fontWeight: "700",
      minHeight: "32px",
    } as Partial<CSSStyleDeclaration>);
    action.addEventListener("click", () => {
      root.replaceChildren();
      opts.onAction?.();
    });
    pill.append(action);
  }

  root.append(pill);

  if (!prefersReducedMotion() && pill.animate) {
    pill.animate(
      [
        { opacity: 0, transform: "translateY(12px) scale(0.96)" },
        { opacity: 1, transform: "translateY(0) scale(1)" },
      ],
      { duration: 260, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
    );
  }

  toastTimer = window.setTimeout(() => {
    if (!pill.isConnected) return;
    if (prefersReducedMotion() || !pill.animate) {
      pill.remove();
      return;
    }
    pill.animate([{ opacity: 1 }, { opacity: 0, transform: "translateY(8px)" }], {
      duration: 200,
      fill: "forwards",
    }).onfinish = () => pill.remove();
  }, 2600);
}