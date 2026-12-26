import { RouterProvider } from "react-router";
import { MotionProvider } from "@/shared/motion/MotionLinks";
import AppProviders from "./providers/AppProviders";
import { router } from "./router";

function wrapDialogFocus(event) {
  if (event.key !== "Tab" || event.altKey || event.ctrlKey || event.metaKey) return;
  const dialog = event.target.closest("dialog:modal");
  if (!dialog) return;

  const controls = dialog.querySelectorAll("button:enabled, a[href], iframe");
  const first = controls[0];
  const last = controls[controls.length - 1];
  if (!first || !last) return;
  if (event.target === (event.shiftKey ? first : last)) {
    event.preventDefault();
    (event.shiftKey ? last : first).focus();
  }
}

export default function App() {
  return (
    <AppProviders>
      <div
        className="min-h-screen bg-bg font-sans text-primary"
        onKeyDown={wrapDialogFocus}
      >
        <MotionProvider>
          <RouterProvider router={router} />
        </MotionProvider>
      </div>
    </AppProviders>
  );
}
