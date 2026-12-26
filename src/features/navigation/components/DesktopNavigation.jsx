import ExploreMenu from "./ExploreMenu";
import { ChevronDown } from "lucide-react";
import { ROUTES } from "@/shared/routes/routePaths";
import NavigationLink, { NavItemContent } from "./NavigationLink";

export default function DesktopNavigation({
  navCopy,
  activeDisciplineKey,
  firstItemRef,
  onClose,
  exploreActive,
  exploreOpen,
  exploreTriggerRef,
  onToggleExplore,
  onExploreTriggerKeyDown,
  onNavigate,
}) {
  return (
    <nav className="nav-desktop" aria-label={navCopy.mainNavAria}>
      <ul className="nav-desktop-list">
        <li>
          <NavigationLink
            to={ROUTES.about}
            index="01"
            label={navCopy.about}
            onClick={onNavigate}
          />
        </li>

        <li
          className="nav-explore-slot"
          onBlur={(event) => {
            if (exploreOpen && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
              onClose();
            }
          }}
        >
          <button
            ref={exploreTriggerRef}
            type="button"
            className="nav-link nav-explore-btn"
            data-active={exploreActive ? "true" : "false"}
            aria-expanded={exploreOpen}
            aria-controls={exploreOpen ? "explore-panel" : undefined}
            onClick={onToggleExplore}
            onKeyDown={onExploreTriggerKeyDown}
          >
            <NavItemContent
              index="02"
              label={navCopy.explore}
              trailing={
                <ChevronDown
                  size={14}
                  aria-hidden="true"
                  className="nav-explore-chevron"
                />
              }
            />
          </button>
          <ExploreMenu
            open={exploreOpen}
            activeDisciplineKey={activeDisciplineKey}
            navCopy={navCopy}
            onClose={onClose}
            onNavigate={onNavigate}
            firstItemRef={firstItemRef}
          />
        </li>

        <li>
          <NavigationLink
            to={ROUTES.contact}
            index="03"
            label={navCopy.contact}
            onClick={onNavigate}
          />
        </li>
      </ul>
    </nav>
  );
}
