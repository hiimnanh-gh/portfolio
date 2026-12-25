import { RouterProvider } from "react-router";
import AppProviders from "./providers/AppProviders";
import { router } from "./router";

function wrapDialogFocus(event) {
  if (event.key !== "Tab" || event.altKey || event.ctrlKey || event.metaKey) return;
  const dialog = event.target.closest("dialog[open]");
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
        className="min-h-screen bg-paper font-sans text-ink-primary"
        onKeyDown={wrapDialogFocus}
      >
        <RouterProvider router={router} />
      </div>
    </AppProviders>
  );
}
