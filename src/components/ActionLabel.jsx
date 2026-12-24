export default function ActionLabel({ children }) {
  return (
    <>
      <span className="action-window"><span>{children}</span></span>
      <svg className="action-trace" viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden="true">
        <path pathLength="1" d="M2 6H21L26 2H65L70 6H98" />
      </svg>
    </>
  );
}
