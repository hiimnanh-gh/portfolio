import { useRevealOnce } from "@/shared/hooks/useRevealOnce";

export default function RevealSection({
  id,
  as: Tag = "section",
  className = "",
  showRule = true,
  ariaLabelledBy,
  tabIndex,
  children,
}) {
  const { ref, isVisible } = useRevealOnce({ threshold: 0, rootMargin: "160px 0px" });

  return (
    <Tag
      ref={ref}
      id={id}
      tabIndex={tabIndex}
      className={className}
      aria-labelledby={ariaLabelledBy}
      data-reveal-section="true"
      data-revealed={isVisible ? "true" : "false"}
    >
      {showRule && (
        <div
          aria-hidden="true"
          className={`h-px w-full bg-hairline origin-left transition-transform duration-[520ms] ease-[var(--ease-enter)] motion-reduce:transition-none motion-reduce:scale-x-100 ${
            isVisible ? "scale-x-100" : "scale-x-0"
          }`}
        />
      )}
      <div
        className={`motion-safe-reveal transform-gpu transition-[transform,opacity] duration-[420ms] ease-[var(--ease-enter)] ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        }`}
      >
        {children}
      </div>
    </Tag>
  );
}
