import BrandMark from "@/shared/brand/BrandMark";
import { getActiveExploreKey } from "@/shared/routes/navigation";

export default function PageCurtain({ curtainRef, pathname }) {
  return (
    <div ref={curtainRef} className="route-curtain" aria-hidden="true"
      data-tone={getActiveExploreKey(pathname) ?? "brand"}>
      <svg viewBox="0 0 1200 680" preserveAspectRatio="none" fill="none" stroke="currentColor">
        {Array.from({ length: 30 }, (_, i) => (
          <path key={i} d={`M-10 ${545 - i * 10} C320 ${30 + i * 18} 745 ${880 - i * 27} 1210 ${100 + i * 9}`} />
        ))}
      </svg>
      <BrandMark tone="monochrome" width={96} height={66} />
    </div>
  );
}
