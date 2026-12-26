import { NavLink } from "@/shared/motion/MotionLinks";

/**
 * Shared visual signature for desktop primary navigation links and disclosure triggers.
 * Pairs a restrained technical index, contact node, readable label and segmented trace.
 */
export function NavItemContent({ index, label, trailing = null }) {
  return (
    <span className="nav-item-inner">
      <span className="nav-item-index tabular-nums-mono" aria-hidden="true">
        <span className="nav-item-node" />
        <span className="nav-item-code">{index}</span>
      </span>
      <span className="nav-item-label">{label}</span>
      {trailing}
      <svg
        className="nav-item-trace"
        viewBox="0 0 100 6"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path pathLength="1" d="M1 4.5 H16 L20 1.5 H80 L84 4.5 H99" />
      </svg>
    </span>
  );
}

export default function NavigationLink({ to, index, label, end = false, onClick }) {
  return (
    <NavLink
      to={to}
      end={end}
      onClick={onClick}
      className={({ isActive }) =>
        `nav-link ${isActive ? "nav-link--active" : ""}`.trim()
      }
    >
      <NavItemContent index={index} label={label} />
    </NavLink>
  );
}
