export default function ScanText({ text, last = false }) {
  function inspect(event) {
    if (event.pointerType === "touch" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const line = event.currentTarget;
    const x = event.clientX - line.getBoundingClientRect().left;
    line.style.setProperty("--probe", x + "px");
    line.dataset.probing = "";
  }

  function release(event) {
    delete event.currentTarget.dataset.probing;
  }

  return (
    <span className="name-line" data-text={text}
      onPointerMove={inspect} onPointerLeave={release} onPointerCancel={release}>
      <span className="name-solid">{text}{last && <i />}</span>
      <span className="name-copper" aria-hidden="true" data-text={text} />
      <span className="name-beam" aria-hidden="true" />
    </span>
  );
}
