"use client";

import dynamic from "next/dynamic";
import { Component, Suspense, useState, type ReactNode } from "react";
import { buttonStyles } from "@/components/ui/button";
import type { ProductModel as Model } from "@/lib/shopify/types";

// three.js loads only when the shopper asks for the 3D view.
const ModelViewerScene = dynamic(
  () => import("@/components/three/model-viewer-scene").then((m) => m.ModelViewerScene),
  { ssr: false, loading: () => <Status>Loading 3D view…</Status> },
);

function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Interactive 3D view of a product, shown only when the product has a 3D model in Shopify.
 * Nothing heavy downloads until the shopper presses "View in 3D".
 */
export function ProductModel({ model, title }: { model: Model; title: string }) {
  const [state, setState] = useState<"idle" | "open" | "unsupported">("idle");
  const label = model.alt ?? `3D model of ${title}`;

  return (
    <div
      className="bg-ivory relative flex aspect-square flex-col items-center justify-center gap-3 overflow-hidden rounded-lg sm:col-span-2"
      data-product-model={state}
    >
      {state === "open" ? (
        <>
          <ModelErrorBoundary>
            <Suspense fallback={<Status>Loading 3D view…</Status>}>
              <div className="absolute inset-0">
                <ModelViewerScene url={model.url} label={label} />
              </div>
            </Suspense>
          </ModelErrorBoundary>
          <p className="text-fg-muted pointer-events-none absolute bottom-3 text-xs">
            Drag to turn · pinch to zoom
          </p>
        </>
      ) : state === "unsupported" ? (
        <Status>Your browser can&apos;t show 3D views. The photos above show this gift.</Status>
      ) : (
        <>
          <p className="font-display text-navy text-xl">See it from every side</p>
          <button
            type="button"
            className={buttonStyles({ variant: "primary" })}
            onClick={() => setState(hasWebGL() ? "open" : "unsupported")}
          >
            View in 3D
          </button>
        </>
      )}
    </div>
  );
}

function Status({ children }: { children: ReactNode }) {
  return (
    <p role="status" className="text-fg-muted px-6 text-center text-sm">
      {children}
    </p>
  );
}

class ModelErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <Status>The 3D view couldn&apos;t load right now. The photos above show this gift.</Status>
    ) : (
      this.props.children
    );
  }
}
