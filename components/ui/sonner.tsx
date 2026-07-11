"use client";

import { Toaster as Sonner, type ToasterProps } from "sonner";

/**
 * Toast styling follows the app's CSS variables, so it automatically
 * matches whichever theme class is on <html>.
 */
function Toaster({ ...props }: ToasterProps) {
  return (
    <Sonner
      className="toaster group"
      position="bottom-right"
      toastOptions={{
        classNames: {
          toast:
            "group toast bg-card! text-card-foreground! border-border! card-glow! rounded-xl!",
          description: "text-muted-foreground!",
          actionButton: "bg-primary! text-primary-foreground!",
          cancelButton: "bg-secondary! text-secondary-foreground!",
        },
      }}
      {...props}
    />
  );
}

export { Toaster };
