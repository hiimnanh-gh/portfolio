import CameraSimulator from "./CameraSimulator";
import PhotoGallery from "./PhotoGallery";

export default function PhotographyStage({ lang, copy, photographyProfile, sinceLabel }) {
  return (
    <section
      id="photography-lab"
      tabIndex={-1}
      className="cr-section cr-photo-section"
      aria-labelledby="photography-lab-heading"
      data-reveal="editorial"
    >
      <header className="cr-section-head">
        <div>
          <p className="cr-kicker tabular-nums-mono">
            {copy.kicker} · {sinceLabel}
          </p>
          <h2 id="photography-lab-heading" className="cr-section-title">
            {copy.heading}
          </h2>
          <p className="cr-section-lead">{copy.lead}</p>
        </div>
      </header>

      <CameraSimulator copy={copy} />

      <PhotoGallery
        lang={lang}
        copy={copy.contactSheet}
        photographyProfile={photographyProfile}
      />
    </section>
  );
}
