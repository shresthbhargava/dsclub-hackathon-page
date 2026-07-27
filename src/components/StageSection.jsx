import RainbowArcs from './RainbowArcs.jsx';

export default function StageSection() {
  return (
    <section id="events" className="section stage-section">
      <RainbowArcs position="top-right" />
      
      <div className="container stage-inner">
        <h2 className="stage-title">Where the <span className="accent-text">magic</span> happens.</h2>
        
        <div className="stage-media">
          {/* Mock Video Embed / Photo Collage */}
          <div className="video-placeholder">
            <div className="play-btn">▶</div>
          </div>
        </div>
      </div>
    </section>
  );
}
