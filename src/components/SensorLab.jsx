import { useRef, useState, useEffect } from "react";
import { Play, RotateCcw } from "lucide-react";
import { RoverSvg } from "./ScrollVelocityBand";

export default function SensorLab({ vi }) {
  const [limit, setLimit] = useState(25);
  const [state, setState] = useState("idle");
  const vehicle = useRef(null);
  const wheels = useRef([]);
  const reading = useRef(null);
  const plot = useRef(null);
  const track = useRef(null);

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const rail = track.current;
    const rover = vehicle.current;
    let frame = 0;
    let start;
    let travelled = state === "done" ? 100 - limit : 0;
    // The distance from the front bumper to the wall represents one metre.
    function paint() {
      const px = (rail.clientWidth - rover.offsetWidth) * travelled / 100;
      rover.style.transform = `translate3d(${px}px,0,0)`;
      const angle = px * 108 / rover.offsetWidth / 8.5;
      for (const wheel of wheels.current) wheel.style.transform = `rotate(${angle}rad)`;
      plot.current.closest(".distance-plot").style.setProperty("--travel", travelled+"%");
      plot.current.setAttribute("d", "M0 0L" + travelled + " " + travelled);
      reading.current.textContent = `${Math.round(100 - travelled)} cm`;
    }
    function run(now) {
      start ??= now;
      travelled = Math.min(100 - limit, (now - start) * 0.043);
      paint();
      if (travelled >= 100 - limit || media.matches) setState("done");
      else frame = requestAnimationFrame(run);
    }
    const resize = new ResizeObserver(paint);
    resize.observe(rail);
    paint();
    if (state === "running") frame = requestAnimationFrame(run);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
    };
  }, [state, limit]);

  return (
    <div className="sensor-lab" id="sensor-lab">
      <div className="lab-prompt">
        <h3>{vi ? "Robot dừng ở đâu?" : "Where will it stop?"}</h3>
        <p>{vi ? "Chọn ngưỡng cảm biến, chạy thử rồi so sánh khoảng cách còn lại với dự đoán của bạn."
          : "Set the sensor threshold, start the rover and compare the remaining distance with your prediction."}</p>
      </div>
      <div className="runway">
        <div className="telemetry">
          <span>{vi ? "Cảm biến khoảng cách" : "Distance sensor"}</span>
          <span ref={reading} />
        </div>
        <div className="rail" ref={track}>
          <div ref={vehicle} className="lab-rover"><RoverSvg wheelRefs={wheels} /></div>
        </div>
        <div className="distance-plot" aria-hidden="true">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0 0L100 100" stroke="#ffffff45" strokeDasharray="4 5"/>
            <path d={"M0 "+(100-limit)+"H100"} stroke="var(--orange)" strokeDasharray="6 4"/>
            <path ref={plot} stroke="#ffc09c" strokeWidth="3"/>
          </svg>
          <span>100 cm</span><span>0</span>
          <b>{vi ? "Quãng đường" : "Travel"} →</b>
        </div>
        <div className="lab-controls">
          <label>
            {vi ? "Ngưỡng dừng" : "Stop threshold"} · {limit} cm
            <input type="range" min="10" max="80" step="5" value={limit}
              aria-valuetext={`${limit} cm`}
              onChange={e => { setLimit(Number(e.target.value)); setState("idle"); }} />
          </label>
          <button type="button" disabled={state === "running"} onClick={() => setState("running")}>
            {state === "done" ? <RotateCcw size={16} /> : <Play size={16} />}
            {state === "done" ? (vi ? "Thử lại" : "Replay") : (vi ? "Chạy thử" : "Run")}
          </button>
        </div>
        <span role="status" className="sr-only">
          {state === "done" && (vi ? `Robot dừng cách vật cản ${limit} cm` : `Stopped ${limit} cm before the wall`)}
        </span>
      </div>
    </div>
  );
}
