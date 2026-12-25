import BrandMark from "./BrandMark";
import "./brand.css";

/**
 * Reusable NA brand lockup pairing the geometric BrandMark with an optional
 * restrained wordmark. Router-agnostic: navigation wrappers (<Link>) compose
 * around <BrandLogo /> rather than coupling brand components to React Router.
 */
export default function BrandLogo({
  variant = "navigation",
  interactive = false,
  tone = "brand",
  name = "Nguyên Anh",
  hoverLabel = "",
  showWordmark = true,
  className = "",
}) {
  const isCompact = variant === "compact";
  const isFooter = variant === "footer";
  const markWidth = isCompact ? 38 : isFooter ? 40 : 44;
  const markHeight = isCompact ? 26 : isFooter ? 28 : 30;
  const hasHoverRoll = interactive && Boolean(hoverLabel);

  return (
    <span
      className={`na-brand-lockup na-brand-lockup--${variant} ${className}`.trim()}
      data-interactive={interactive ? "true" : "false"}
    >
      <BrandMark
        width={markWidth}
        height={markHeight}
        interactive={interactive}
        tone={tone}
      />

      {showWordmark && !isCompact && (
        <span className="na-brand-wordmark" aria-hidden="true">
          <span
            className="na-brand-wordmark-track"
            data-has-hover={hasHoverRoll ? "true" : "false"}
          >
            <span className="na-brand-wordmark-primary">{name}</span>
            {hasHoverRoll && (
              <span className="na-brand-wordmark-return">
                <span>{hoverLabel}</span>
                <span className="na-brand-return-arrow" aria-hidden="true">
                  ↑
                </span>
              </span>
            )}
          </span>
        </span>
      )}
    </span>
  );
}
