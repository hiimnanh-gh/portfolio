import { useEffect, useId, useRef, useState } from "react";
import { Check, Monitor, Moon, Sun } from "lucide-react";
import { formatTemplate } from "@/content";
import { useLanguage } from "@/shared/contexts/languageContext";
import { useTheme } from "@/shared/contexts/themeContext";
import "./theme-switch.css";

const THEME_OPTIONS = [
  { id: "system", Icon: Monitor },
  { id: "light", Icon: Sun },
  { id: "dark", Icon: Moon },
];

export default function ThemeSwitch({
  variant = "segmented",
  open: controlledOpen,
  onOpenChange,
}) {
  const { locale } = useLanguage();
  const { themePreference, setThemePreference } = useTheme();
  const themeCopy = locale.common.theme;

  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const isControlled = typeof controlledOpen === "boolean";
  const open = isControlled ? controlledOpen : uncontrolledOpen;

  function setOpen(next) {
    const resolved = typeof next === "function" ? next(open) : next;
    if (!isControlled) {
      setUncontrolledOpen(resolved);
    }
    onOpenChange?.(resolved);
  }

  const menuId = useId();
  const wrapRef = useRef(null);
  const triggerRef = useRef(null);
  const optionRefs = useRef([]);

  const activeOption =
    THEME_OPTIONS.find((item) => item.id === themePreference) ?? THEME_OPTIONS[0];
  const ActiveIcon = activeOption.Icon;
  const activeLabel = themeCopy[activeOption.id];

  useEffect(() => {
    if (!open || variant !== "menu" || isControlled) return undefined;

    function onPointerDown(event) {
      if (wrapRef.current && !wrapRef.current.contains(event.target)) {
        setUncontrolledOpen(false);
      }
    }

    function onKeyDown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        setUncontrolledOpen(false);
        triggerRef.current?.focus({ preventScroll: true });
      }
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, variant, isControlled]);

  function handleMenuKeyDown(event) {
    if (!open) {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        setOpen(true);
        requestAnimationFrame(() => optionRefs.current[0]?.focus());
      }
      return;
    }

    const nodes = optionRefs.current.filter(Boolean);
    if (!nodes.length) return;
    const idx = nodes.indexOf(document.activeElement);

    if (event.key === "ArrowDown") {
      event.preventDefault();
      nodes[(idx + 1 + nodes.length) % nodes.length]?.focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      nodes[(idx - 1 + nodes.length) % nodes.length]?.focus();
    } else if (event.key === "Home") {
      event.preventDefault();
      nodes[0]?.focus();
    } else if (event.key === "End") {
      event.preventDefault();
      nodes[nodes.length - 1]?.focus();
    }
  }

  if (variant === "menu") {
    const ariaLabel = formatTemplate(themeCopy.currentTemplate, {
      mode: activeLabel,
    });

    return (
      <div
        ref={wrapRef}
        className="theme-menu"
        onKeyDown={(event) => {
          if (open && event.key === "Escape") {
            event.preventDefault();
            event.stopPropagation();
            setOpen(false);
            triggerRef.current?.focus({ preventScroll: true });
            return;
          }
          handleMenuKeyDown(event);
        }}
        onBlur={(event) => {
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
            setOpen(false);
          }
        }}
      >
        <button
          ref={triggerRef}
          type="button"
          className="theme-menu-trigger"
          aria-expanded={open}
          aria-haspopup="true"
          aria-controls={menuId}
          aria-label={ariaLabel}
          title={ariaLabel}
          onClick={() => setOpen((prev) => !prev)}
        >
          <ActiveIcon size={17} aria-hidden="true" />
        </button>

        {open && (
          <div
            id={menuId}
            role="group"
            aria-label={themeCopy.label}
            className="theme-menu-panel"
          >
            {THEME_OPTIONS.map((option, idx) => {
              const Icon = option.Icon;
              const selected = themePreference === option.id;
              return (
                <button
                  key={option.id}
                  ref={(node) => {
                    optionRefs.current[idx] = node;
                  }}
                  type="button"
                  aria-pressed={selected}
                  className="theme-menu-option"
                  onClick={() => {
                    setThemePreference(option.id);
                    setOpen(false);
                    triggerRef.current?.focus({ preventScroll: true });
                  }}
                >
                  <Icon size={15} aria-hidden="true" />
                  <span>{themeCopy[option.id]}</span>
                  {selected && (
                    <Check
                      size={14}
                      aria-hidden="true"
                      className="theme-menu-check"
                    />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className="theme-segmented"
      role="group"
      aria-label={themeCopy.label}
    >
      {THEME_OPTIONS.map((option) => {
        const Icon = option.Icon;
        const selected = themePreference === option.id;
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={selected}
            className="theme-segmented-btn"
            onClick={() => setThemePreference(option.id)}
          >
            <Icon size={14} aria-hidden="true" />
            <span>{themeCopy[option.id]}</span>
          </button>
        );
      })}
    </div>
  );
}
