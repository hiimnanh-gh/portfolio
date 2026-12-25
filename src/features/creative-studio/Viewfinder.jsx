import { useState } from "react";
import { Grid3X3 } from "lucide-react";
import rooftop from "./rooftop.jpg";

const grades = ["original", "cool", "mono"];

export default function Viewfinder({ copy }) {
  const [lens, setLens] = useState(35);
  const [grade, setGrade] = useState("original");
  const [grid, setGrid] = useState(false);

  return (
    <figure className="art-camera">
      <div className="art-frame" data-grade={grade}>
        <img src={rooftop} width="1672" height="941" fetchPriority="high"
          style={{ transform: `scale(${lens / 35})` }} alt={copy.alt} />
        {grid && <div className="art-thirds" aria-hidden="true" />}
        <div className="art-readout" aria-hidden="true">
          <span>HÀ NỘI &nbsp; / &nbsp; 16:9</span>
          <span>{lens} MM</span>
        </div>
      </div>
      <div className="art-toolbar">
        <div role="group" aria-label={copy.lens}>
          {[35, 50, 85].map(mm => (
            <button type="button" key={mm} aria-pressed={lens === mm}
              onClick={() => setLens(mm)}>{mm} mm</button>
          ))}
        </div>
        <div role="group" aria-label={copy.grade}>
          {grades.map(id => (
            <button type="button" key={id} onClick={() => setGrade(id)}
              aria-pressed={grade === id}>{copy[id]}</button>
          ))}
        </div>
        <button type="button" aria-pressed={grid} onClick={() => setGrid(!grid)}>
          <Grid3X3 size={16} aria-hidden="true" />{copy.grid}
        </button>
      </div>
      <figcaption>{copy.credit}</figcaption>
    </figure>
  );
}
