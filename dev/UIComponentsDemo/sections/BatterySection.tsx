import { Battery } from '../../../src';
import { PlugFilledIcon, PlugIcon } from '../../../src/components/icons';

export function BatterySection() {
  // Get theme from document class for monochrome examples
  const theme = document.documentElement.classList.contains('dark') ? 'dark' : 'light';

  return (
    <section className="dev-section">
      <h2>Battery</h2>
      <div className="dev-row">
        <div className="dev-item">
          <Battery percentage={0.05} colored />
          <span>5% (danger)</span>
        </div>
        <div className="dev-item">
          <Battery percentage={0.15} colored />
          <span>15% (warning)</span>
        </div>
        <div className="dev-item">
          <Battery percentage={0.75} colored />
          <span>75% (success)</span>
        </div>
        <div className="dev-item">
          <Battery percentage={1} colored />
          <span>100% (full)</span>
        </div>
        <div className="dev-item">
          <Battery percentage={0.6} status="charging" colored />
          <span>Charging</span>
        </div>
      </div>
      <h3>Monochrome</h3>
      <div className="dev-row">
        <Battery percentage={0.5} darkMode={theme === 'dark'} />
        <Battery percentage={0.25} darkMode={theme === 'dark'} />
        <Battery percentage={0} darkMode={theme === 'dark'} />
      </div>

      <h3>Custom right-side icon</h3>
      <p style={{ marginBottom: 12, color: 'var(--nc-text-weak)' }}>
        By default the icon on the right is derived from <code>status</code> (a lightning bolt while
        charging). Pass <code>icon</code> to render your own node instead — it is always shown,
        whatever the status.
      </p>
      <div className="dev-row">
        <div className="dev-item">
          <Battery percentage={0.6} status="charging" />
          <span>Default lightning (charging)</span>
        </div>
        <div className="dev-item">
          <Battery percentage={0.6} status="charging" icon={<PlugIcon />} />
          <span>icon overrides status</span>
        </div>
        <div className="dev-item">
          <Battery percentage={0.08} colored icon={<PlugIcon />} />
          <span>icon follows color (danger)</span>
        </div>
        <div className="dev-item">
          <Battery percentage={0.75} colored icon={<PlugFilledIcon />} />
          <span>filled icon (success)</span>
        </div>
      </div>
    </section>
  );
}
