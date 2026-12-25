import { memo, useEffect, useRef, useState } from "react";
import { Layers, ScanLine } from "lucide-react";
import ActionLabel from "@/shared/ui/ActionLabel";

/**
 * Shared isometric architectural laboratory geometry rendered in two registered passes:
 * - "model": Warm drafting ivory volumes, Blueprint Navy glass curtain walls,
 *            Deep Carbon trusses, and Signal Orange structural accents.
 * - "blueprint": Technical Navy drafting plate with wireframe outlines, interior
 *                load columns, dashed projection axes, and copper construction nodes.
 *
 * Abstract engineering studio representation — does not depict a real physical campus.
 */
function ArchitecturalScene({ variant }) {
  const isBlueprint = variant === "blueprint";
  const strokeMain = isBlueprint ? "#9BD5F2" : "#161614";
  const strokeSub = isBlueprint ? "rgba(155, 213, 242, 0.45)" : "rgba(22, 22, 20, 0.32)";
  const accent = "#FF6825";

  return (
    <svg
      viewBox="0 0 460 310"
      fill="none"
      aria-hidden="true"
      className={`arch-svg arch-svg-${variant}`}
    >
      {/* Background surface & drafting grid */}
      <rect width="460" height="310" fill={isBlueprint ? "#0D2333" : "#FAF8F4"} />
      <g stroke={isBlueprint ? "rgba(155, 213, 242, 0.1)" : "rgba(22, 22, 20, 0.055)"} strokeWidth="1">
        {Array.from({ length: 19 }, (_, i) => (
          <line key={`vx-${i}`} x1={(i + 1) * 24} y1="0" x2={(i + 1) * 24} y2="310" />
        ))}
        {Array.from({ length: 12 }, (_, i) => (
          <line key={`hy-${i}`} x1="0" y1={(i + 1) * 24} x2="460" y2={(i + 1) * 24} />
        ))}
      </g>

      {/* Isometric foundation datum axes & base footprint (Phase 1) */}
      <g className="arch-phase-1">
        <path
          d="M52 224 L230 132 L408 224 L230 296 Z"
          fill={isBlueprint ? "rgba(27, 73, 101, 0.28)" : "#EAE5DA"}
          stroke={strokeSub}
          strokeWidth="1.2"
          strokeDasharray={isBlueprint ? "5 4" : undefined}
        />
        {/* Isometric ground axis extension lines */}
        <path
          d="M28 236 L230 132 L432 236 M230 302 V124"
          stroke={isBlueprint ? "rgba(255, 104, 37, 0.36)" : "rgba(27, 73, 101, 0.22)"}
          strokeWidth="1"
          strokeDasharray="3 4"
        />
        {/* Ground datum ticks */}
        <circle cx="230" cy="296" r="3" fill={accent} />
        <circle cx="52" cy="224" r="2.5" fill={strokeMain} />
        <circle cx="408" cy="224" r="2.5" fill={strokeMain} />
      </g>

      {/* Tier 1: Lower Structural Plinth & Engineering Hall (Phase 2) */}
      <g className="arch-phase-2">
        {/* Left wall */}
        <polygon
          points="94,214 230,272 230,218 94,160"
          fill={isBlueprint ? "rgba(155, 213, 242, 0.06)" : "#EFEADF"}
          stroke={strokeMain}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        {/* Right curtain-glass facade */}
        <polygon
          points="230,272 366,214 366,160 230,218"
          fill={isBlueprint ? "rgba(155, 213, 242, 0.1)" : "#142F40"}
          stroke={strokeMain}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        {/* Tier 1 roof slab */}
        <polygon
          points="94,160 230,104 366,160 230,218"
          fill={isBlueprint ? "rgba(255, 104, 37, 0.08)" : "#FAF8F4"}
          stroke={strokeMain}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />

        {/* Structural vertical columns along left & right bays */}
        <g stroke={isBlueprint ? "#FF894C" : "#161614"} strokeWidth={isBlueprint ? "1.4" : "1.1"}>
          {[0.25, 0.5, 0.75].map((t) => {
            const lx = 94 + (230 - 94) * t;
            const ly = 214 + (272 - 214) * t;
            const rx = 230 + (366 - 230) * t;
            const ry = 272 + (214 - 272) * t;
            return (
              <g key={t}>
                <line x1={lx} y1={ly} x2={lx} y2={ly - 54} />
                <line x1={rx} y1={ry} x2={rx} y2={ry - 54} stroke={isBlueprint ? "#9BD5F2" : "rgba(255,244,219,0.28)"} />
              </g>
            );
          })}
        </g>

        {/* Internal blueprint load frame (revealed clearly in Blueprint mode / lens) */}
        {isBlueprint && (
          <g stroke="#FF894C" strokeWidth="1" strokeDasharray="3 3" opacity="0.78">
            <line x1="230" y1="104" x2="230" y2="272" />
            <line x1="162" y1="132" x2="298" y2="243" />
            <line x1="298" y1="132" x2="162" y2="243" />
          </g>
        )}
      </g>

      {/* Tier 2: Cantilevered Software & Systems Laboratory Volume (Phase 3) */}
      <g className="arch-phase-3">
        {/* Cantilever shadow cast on Tier 1 roof */}
        {!isBlueprint && (
          <polygon points="132,162 230,204 336,159 230,118" fill="rgba(22, 22, 20, 0.1)" />
        )}

        {/* Left recessed studio facade */}
        <polygon
          points="126,154 230,198 230,136 126,92"
          fill={isBlueprint ? "rgba(155, 213, 242, 0.08)" : "#1B4965"}
          stroke={strokeMain}
          strokeWidth="1.45"
          strokeLinejoin="round"
        />
        {/* Right warm ivory cantilevered lab wing */}
        <polygon
          points="230,198 344,150 344,88 230,136"
          fill={isBlueprint ? "rgba(255, 104, 37, 0.1)" : "#FFF4DB"}
          stroke={strokeMain}
          strokeWidth="1.45"
          strokeLinejoin="round"
        />
        {/* Upper roof terrace */}
        <polygon
          points="126,92 238,46 344,88 230,136"
          fill={isBlueprint ? "rgba(155, 213, 242, 0.12)" : "#F4F1EA"}
          stroke={strokeMain}
          strokeWidth="1.45"
          strokeLinejoin="round"
        />

        {/* Horizontal glass mullions on left blue facade */}
        <g stroke={isBlueprint ? "#9BD5F2" : "rgba(255, 244, 219, 0.36)"} strokeWidth="1">
          <line x1="126" y1="112" x2="230" y2="156" />
          <line x1="126" y1="133" x2="230" y2="177" />
          <line x1="160" y1="106" x2="160" y2="168" />
          <line x1="195" y1="121" x2="195" y2="183" />
        </g>

        {/* Signal Orange cantilevered structural datum beam & studio skylight */}
        <polygon
          points="230,136 344,88 344,96 230,144"
          fill={isBlueprint ? "rgba(255, 104, 37, 0.45)" : accent}
          stroke={isBlueprint ? accent : "#161614"}
          strokeWidth="1.1"
        />
        {/* Rooftop precision telemetry skylight */}
        <polygon
          points="190,82 238,62 282,80 234,100"
          fill={isBlueprint ? "rgba(255, 104, 37, 0.2)" : "#142F40"}
          stroke={isBlueprint ? accent : "#161614"}
          strokeWidth="1.2"
        />
        <line x1="214" y1="72" x2="258" y2="90" stroke={isBlueprint ? "#FFF4DB" : "rgba(255,244,219,0.5)"} strokeWidth="1" />

        {/* Architectural copper circulation pathway on right facade */}
        <path
          className="arch-circuit-line"
          pathLength="1"
          d="M248 164 L286 148 V126 L322 111"
          stroke={accent}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="248" cy="164" r="3" fill={accent} />
        <circle cx="322" cy="111" r="3" fill={isBlueprint ? "#FFF4DB" : accent} stroke={accent} strokeWidth="1.2" />
      </g>

      {/* Elevation calibration ticks & drafting annotations (Phase 4 — geometric levels only) */}
      <g className="arch-phase-4" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="9.5">
        {/* Right vertical elevation scale bar */}
        <line x1="404" y1="46" x2="404" y2="214" stroke={strokeSub} strokeWidth="1" />
        {[
          { y: 46, label: "EL.03" },
          { y: 136, label: "EL.02" },
          { y: 214, label: "EL.01" },
        ].map(({ y, label }) => (
          <g key={label}>
            <line x1="398" y1={y} x2="410" y2={y} stroke={accent} strokeWidth="1.2" />
            <text x="415" y={y + 3.5} fill={isBlueprint ? "#9BD5F2" : "#636058"}>
              {label}
            </text>
          </g>
        ))}

        {/* Blueprint registration target */}
        <g stroke={accent} strokeWidth="1">
          <circle cx="238" cy="46" r="7" strokeDasharray="2 3" />
          <line x1="238" y1="35" x2="238" y2="57" />
          <line x1="227" y1="46" x2="249" y2="46" />
        </g>

        <text
          x="18"
          y="292"
          fill={isBlueprint ? "#9BD5F2" : "#636058"}
          fontSize="9"
          letterSpacing="0.06em"
        >
          {isBlueprint ? "ISO-30° // WIREFRAME SECTION" : "ISO-30° // ACADEMIC STUDIO MODEL"}
        </text>
      </g>
    </svg>
  );
}

export default memo(function AcademicIllustration({ vi, revealed, reducedMotion, active }) {
  const stageRef = useRef(null);
  const rectRef = useRef(null);
  const [blueprintMode, setBlueprintMode] = useState(false);

  useEffect(() => {
    const node = stageRef.current;
    if (!node || typeof window === "undefined") return undefined;

    const fine = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
    );
    let raf = 0;
    let px = 0;
    let py = 0;

    function cacheRect() {
      rectRef.current = node.getBoundingClientRect();
    }

    function paint() {
      raf = 0;
      const rect = rectRef.current ?? node.getBoundingClientRect();
      node.style.setProperty("--lens-x", `${(px - rect.left).toFixed(1)}px`);
      node.style.setProperty("--lens-y", `${(py - rect.top).toFixed(1)}px`);
      node.dataset.inspect = "true";
    }

    function onMove(event) {
      if (!fine.matches || event.pointerType === "touch") return;
      if (event.target instanceof Element && event.target.closest(".arch-mode-toggle")) {
        onLeave();
        return;
      }
      px = event.clientX;
      py = event.clientY;
      if (!raf) raf = requestAnimationFrame(paint);
    }

    function onLeave() {
      cancelAnimationFrame(raf);
      raf = 0;
      delete node.dataset.inspect;
    }

    cacheRect();
    const ro = new ResizeObserver(cacheRect);
    ro.observe(node);
    window.addEventListener("scroll", cacheRect, { passive: true });
    node.addEventListener("pointermove", onMove);
    node.addEventListener("pointerleave", onLeave);
    fine.addEventListener("change", onLeave);

    return () => {
      onLeave();
      ro.disconnect();
      window.removeEventListener("scroll", cacheRect);
      node.removeEventListener("pointermove", onMove);
      node.removeEventListener("pointerleave", onLeave);
      fine.removeEventListener("change", onLeave);
    };
  }, []);

  const toggleLabel = blueprintMode
    ? vi ? "Mô hình" : "Model"
    : vi ? "Bản vẽ" : "Blueprint";

  return (
    <div
      className="arch-plate"
      data-built={revealed ? "true" : "false"}
      data-active={active ? "true" : "false"}
    >
      <div
        ref={stageRef}
        className="arch-stage"
        data-blueprint={blueprintMode ? "true" : "false"}
        role="img"
        aria-label={
          vi
            ? "Minh họa kiến trúc kỹ thuật trừu tượng cho giai đoạn đào tạo đại học"
            : "Abstract isometric architectural engineering illustration for university education"
        }
      >
        <div className="arch-corners" aria-hidden="true">
          <i /><i /><i /><i />
        </div>

        {/* Base Architectural Model Layer */}
        <div className="arch-layer arch-layer-model">
          <ArchitecturalScene variant="model" />
        </div>

        {/* Registered Blueprint Wireframe Layer (revealed via circular lens or full toggle) */}
        <div className="arch-layer arch-layer-blueprint">
          <ArchitecturalScene variant="blueprint" />
        </div>

        {/* Precision Circular Inspection Reticle */}
        {!reducedMotion && (
          <span className="arch-lens-reticle" aria-hidden="true">
            <i />
          </span>
        )}

        {/* Top-left subtle mode tag */}
        <span className="arch-plate-tag tabular-nums-mono" aria-hidden="true">
          {blueprintMode
            ? vi ? "CHẾ ĐỘ BẢN VẼ" : "BLUEPRINT VIEW"
            : vi ? "MÔ HÌNH KHỐI" : "STUDIO MODEL"}
        </span>

        {/* Explicit accessible Blueprint / Model toggle (Hero scan-switch lineage) */}
        <button
          type="button"
          className="arch-mode-toggle"
          aria-pressed={blueprintMode}
          onClick={() => setBlueprintMode((prev) => !prev)}
        >
          <span className="arch-toggle-icon" aria-hidden="true">
            {blueprintMode ? <Layers size={15} /> : <ScanLine size={15} />}
          </span>
          <ActionLabel>{toggleLabel}</ActionLabel>
        </button>
      </div>
    </div>
  );
});
