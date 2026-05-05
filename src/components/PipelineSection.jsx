import { useMemo } from 'react';
import CircularGallery from './CircularGallery.jsx';
import { useI18n } from '../i18n/I18nProvider.jsx';

const PIPELINE_IMAGES = [
  { image: '/pipeline/camera.png', text: 'Camera / Video Feed' },
  { image: '/pipeline/preprocess.png', text: 'Frame Preprocessing' },
  { image: '/pipeline/yolo.png', text: 'YOLOv11 Detection' },
  { image: '/pipeline/faiss.png', text: 'FAISS SKU Matching' },
  { image: '/pipeline/planogram.png', text: 'Planogram Engine' },
  { image: '/pipeline/forecast.png', text: 'Forecast + Alert' },
  { image: '/pipeline/dashboard.png', text: 'Dashboard + Notify' },
];

export default function PipelineSection() {
  const { content } = useI18n();
  const galleryItems = useMemo(() => content.pipeline.gallery, [content.pipeline.gallery]);

  return (
    <section id="pipeline" className="pipeline-section">
      <div className="pipeline-inner">
        <div className="reveal">
          <div className="section-tag">{content.pipeline.tag}</div>
          <h2 className="section-title">{content.pipeline.title}</h2>
          <p className="section-sub">{content.pipeline.sub}</p>
        </div>

        <div className="pipeline-gallery-wrap reveal" style={{ transitionDelay: '0.2s' }}>
          <CircularGallery
            items={galleryItems}
            bend={1}
            textColor="#ffffff"
            borderRadius={0.05}
            scrollSpeed={2}
            scrollEase={0.05}
          />
        </div>

        <div className="tech-stack-grid">
          {content.pipeline.tech.map((tech, i) => (
            <div key={tech.name} className="tech-stack-card reveal" style={{ transitionDelay: `${(i+1)*0.05}s` }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>{tech.icon}</div>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>{tech.name}</div>
              <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>{tech.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
