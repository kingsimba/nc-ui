import { useState } from 'react';
import { Button } from '../../../src/components/Button';

const accents = ['Default', 'Blue', 'Violet', 'Rose'];

export function StylesSection() {
    const [accent, setAccent] = useState(() => document.documentElement.dataset.accent ?? 'default');

    const selectAccent = (value: string) => {
        const root = document.documentElement;
        if (value === 'default') delete root.dataset.accent;
        else root.dataset.accent = value;
        setAccent(value);
    };

    return (
        <>
            <section className="dev-section">
                <h2 id="theme-color">Theme Color</h2>
                <div className="dev-accents" role="group" aria-labelledby="theme-color">
                    {accents.map(label => {
                        const value = label.toLowerCase();
                        return (
                            <Button key={value} data-accent={value} aria-pressed={accent === value}
                                onClick={() => selectAccent(value)}>
                                <span className="dev-swatch" aria-hidden="true" />
                                {label}
                            </Button>
                        );
                    })}
                </div>
            </section>

            <section className="dev-section">
                <h2>Typography</h2>
                <p style={{ marginBottom: '1rem', color: 'var(--nc-text-weak)' }}>
                    Reusable heading and text styles
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <h1 className="h1">Heading 1 (.h1)</h1>
                    <h2 className="h2">Heading 2 (.h2)</h2>
                    <h3 className="h3">Heading 3 (.h3)</h3>
                    <h4 className="h4">Heading 4 (.h4)</h4>
                </div>
            </section>

            <section className="dev-section">
                <h2>Text Colors</h2>
                <p style={{ marginBottom: '1rem', color: 'var(--nc-text-weak)' }}>
                    CSS variables and paragraph classes for text styling
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <span style={{ color: 'var(--nc-text)', fontWeight: 500 }}>
                            Primary Text
                        </span>
                        <code>--nc-text</code>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <span style={{ color: 'var(--nc-text-weak)' }}>
                            Weak Text (secondary)
                        </span>
                        <code>--nc-text-weak</code>
                        <code>p.weak</code>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <span style={{ color: 'var(--nc-text-weaker)' }}>
                            Weaker Text (tertiary)
                        </span>
                        <code>--nc-text-weaker</code>
                        <code>p.weaker</code>
                    </div>
                </div>
                <div style={{ marginTop: '16px' }} className="block">
                    <p>Default paragraph text</p>
                    <p className="weak">Paragraph with .weak class</p>
                    <p className="weaker">Paragraph with .weaker class</p>
                </div>
            </section>

            <section className="dev-section">
                <h2>Code</h2>
                <p style={{ marginBottom: '1rem', color: 'var(--nc-text-weak)' }}>
                    Inline and block code styling
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div>
                        <h4 style={{ marginBottom: '8px', color: 'var(--nc-text-weak)', fontSize: '13px' }}>Inline Code</h4>
                        <div>
                            Use <code>.code</code> class for inline code like{' '}
                            <code>variableName</code> or{' '}
                            <code>--nc-primary</code>
                        </div>
                    </div>
                    <div>
                        <h4 style={{ marginBottom: '8px', color: 'var(--nc-text-weak)', fontSize: '13px' }}>Code Block</h4>
                        <div className="code-block">{`// Use .code-block for multi-line code
const config = {
  theme: 'dark',
  primary: '--nc-primary'
};`}</div>
                    </div>
                </div>
            </section>

            <section className="dev-section">
                <h2>Tags</h2>
                <p style={{ marginBottom: '1rem', color: 'var(--nc-text-weak)' }}>
                    Colored tags for status indicators and labels
                </p>
                <div className="dev-row" style={{ flexWrap: 'wrap' }}>
                    <span className="tag red">Red Tag</span>
                    <span className="tag yellow">Yellow Tag</span>
                    <span className="tag green">Green Tag</span>
                    <span className="tag blue">Blue Tag</span>
                    <span className="tag">Default Tag</span>
                </div>
                <div style={{ marginTop: '16px' }}>
                    <p style={{ color: 'var(--nc-text-weak)', fontSize: '14px' }}>
                        Use cases: status badges, category labels, notification counts
                    </p>
                </div>
            </section>

            <section className="dev-section">
                <h2>Blocks</h2>
                <p style={{ marginBottom: '1rem', color: 'var(--nc-text-weak)' }}>
                    Use <code>.block</code> for semantic notice surfaces and callouts. Add <code>.icon</code> when the block should render a status icon.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div>
                        <h4 style={{ marginBottom: '8px', color: 'var(--nc-text-weak)', fontSize: '13px' }}>.block</h4>
                        <div className="block">
                            A solid block container with background and border
                        </div>
                    </div>
                    <div>
                        <h4 style={{ marginBottom: '8px', color: 'var(--nc-text-weak)', fontSize: '13px' }}>.block.note</h4>
                        <div className="block note">
                            A note block for informational content or tips
                        </div>
                    </div>
                    <div>
                        <h4 style={{ marginBottom: '8px', color: 'var(--nc-text-weak)', fontSize: '13px' }}>.block.note.icon</h4>
                        <div className="block note icon">
                            A note block with an icon for informational content or tips
                        </div>
                    </div>
                    <div>
                        <h4 style={{ marginBottom: '8px', color: 'var(--nc-text-weak)', fontSize: '13px' }}>.block.warning</h4>
                        <div className="block warning">
                            A warning block for important notices or cautions
                        </div>
                    </div>
                    <div>
                        <h4 style={{ marginBottom: '8px', color: 'var(--nc-text-weak)', fontSize: '13px' }}>.block.warning.icon</h4>
                        <div className="block warning icon">
                            A warning block with an icon for important notices or cautions
                        </div>
                    </div>
                    <div>
                        <h4 style={{ marginBottom: '8px', color: 'var(--nc-text-weak)', fontSize: '13px' }}>.block.danger</h4>
                        <div className="block danger">
                            A danger block for critical warnings or errors
                        </div>
                    </div>
                    <div>
                        <h4 style={{ marginBottom: '8px', color: 'var(--nc-text-weak)', fontSize: '13px' }}>.block.danger.icon</h4>
                        <div className="block danger icon">
                            A danger block with an icon for critical warnings or errors
                        </div>
                    </div>
                    <div>
                        <h4 style={{ marginBottom: '8px', color: 'var(--nc-text-weak)', fontSize: '13px' }}>.block.dashed</h4>
                        <div className="block danger dashed">
                            A dashed border container, useful for drop zones or placeholder areas
                        </div>
                    </div>
                </div>
            </section>

            <section className="dev-section">
                <h2>Cards</h2>
                <p style={{ marginBottom: '1rem', color: 'var(--nc-text-weak)' }}>
                    Use <code>.card</code> for neutral layout surfaces, stacked panels, and card-over-card compositions.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div>
                        <h4 style={{ marginBottom: '8px', color: 'var(--nc-text-weak)', fontSize: '13px' }}>.card</h4>
                        <div className="card">
                            A neutral card surface for grouping related content
                        </div>
                    </div>
                    <div>
                        <h4 style={{ marginBottom: '8px', color: 'var(--nc-text-weak)', fontSize: '13px' }}>Card over card</h4>
                        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                                <div>
                                    <h4 style={{ margin: 0 }}>Project summary</h4>
                                    <p className="weak">Nested cards create hierarchy for dashboards, settings, and summaries.</p>
                                </div>
                                <span className="tag blue">Preview</span>
                            </div>
                            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', alignItems: 'center' }}>
                                    <strong>Revenue sync</strong>
                                    <span className="tag green">Healthy</span>
                                </div>
                                <p className="weak">Inner cards work well for detail rows, settings groups, and dashboard summaries.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="dev-section">
                <h2>Lists</h2>
                <p style={{ marginBottom: '1rem', color: 'var(--nc-text-weak)' }}>
                    Styled unordered and ordered lists with muted markers
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '24px' }}>
                    <div>
                        <h4 style={{ marginBottom: '8px', color: 'var(--nc-text-weak)', fontSize: '13px' }}>Unordered List (ul)</h4>
                        <ul>
                            <li>First item</li>
                            <li>Second item</li>
                            <li>Third item</li>
                        </ul>
                    </div>
                    <div>
                        <h4 style={{ marginBottom: '8px', color: 'var(--nc-text-weak)', fontSize: '13px' }}>Ordered List (ol)</h4>
                        <ol>
                            <li>First step</li>
                            <li>Second step</li>
                            <li>Third step</li>
                        </ol>
                    </div>
                    <div>
                        <h4 style={{ marginBottom: '8px', color: 'var(--nc-text-weak)', fontSize: '13px' }}>No Dots (ul.no-dots)</h4>
                        <ul className="no-dots">
                            <li>Clean item</li>
                            <li>No bullet points</li>
                            <li>Minimal style</li>
                        </ul>
                    </div>
                </div>
            </section>

            <section className="dev-section">
                <h2>Theme Colors</h2>
                <p style={{ marginBottom: '1rem', color: 'var(--nc-text-weak)' }}>
                    Core color palette available as CSS variables
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '12px' }}>
                    <ColorSwatch variable="--nc-primary" label="Primary" />
                    <ColorSwatch variable="--nc-danger" label="Danger" />
                    <ColorSwatch variable="--nc-warning" label="Warning" />
                    <ColorSwatch variable="--nc-success" label="Success" />
                </div>
            </section>

            <section className="dev-section">
                <h2>Background Colors</h2>
                <p style={{ marginBottom: '1rem', color: 'var(--nc-text-weak)' }}>
                    Layered background colors for creating depth
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '12px' }}>
                    <ColorSwatch variable="--nc-bg" label="Background" />
                    <ColorSwatch variable="--nc-bg-secondary" label="Background Secondary" />
                    <ColorSwatch variable="--nc-bg-tertiary" label="Background Tertiary" />
                    <ColorSwatch variable="--nc-bg-quaternary" label="Background Quaternary" />
                </div>
            </section>

            <section className="dev-section">
                <h2>UI Element Colors</h2>
                <p style={{ marginBottom: '1rem', color: 'var(--nc-text-weak)' }}>
                    Colors for borders, buttons, scrollbars, and interactive elements
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '12px' }}>
                    <ColorSwatch variable="--nc-border" label="Border" />
                    <ColorSwatch variable="--nc-button-bg" label="Button Background" />
                    <ColorSwatch variable="--nc-button-border" label="Button Border" />
                    <ColorSwatch variable="--nc-button-hover" label="Button Hover" />
                    <ColorSwatch variable="--nc-scrollbar-thumb" label="Scrollbar Thumb" />
                    <ColorSwatch variable="--nc-scrollbar-thumb-hover" label="Scrollbar Thumb Hover" />
                </div>
            </section>

            <section className="dev-section">
                <h2>Scrollbars</h2>
                <p style={{ marginBottom: '1rem', color: 'var(--nc-text-weak)' }}>
                    Use <code>--nc-scrollbar-thumb</code> and <code>--nc-scrollbar-thumb-hover</code> to style scrollable panels consistently across light and dark themes.
                </p>
                <div className="ui-scrollbar-sample">
                    {Array.from({ length: 12 }, (_, i) => (
                        <div key={i} style={{ padding: '4px 0', fontSize: '13px', color: i % 2 === 0 ? 'var(--nc-text)' : 'var(--nc-text-weak)' }}>
                            Scrollable panel row {i + 1} — hover the scrollbar thumb to preview <code>--nc-scrollbar-thumb-hover</code>
                        </div>
                    ))}
                </div>
            </section>

            <section className="dev-section">
                <h2>CSS Variables Reference</h2>
                <p style={{ marginBottom: '1rem', color: 'var(--nc-text-weak)' }}>
                    Quick reference for all available CSS variables (light default + <code>:root.dark</code>)
                </p>
                <div className="code-block">
                    {`:root {
  /* Core colors (surface hierarchy: bg -> secondary -> tertiary -> quaternary) */
  --nc-bg: #e5e5e3;            /* App backdrop / outer canvas */
  --nc-bg-secondary: #efefed;  /* Taskbar / title bar / tab bar chrome */
  --nc-bg-tertiary: #f8f8f7;   /* App content canvas & nested card surface */
  --nc-bg-quaternary: #ffffff; /* Elevated card / popover / input surface */
  --nc-muted: #646663;
  --nc-text: #222422;
  --nc-text-weak: #646663;
  --nc-text-weaker: #81837f;
  --nc-primary: #086960;
  --nc-danger: #bd3643;
  --nc-warning: #b55809;
  --nc-success: #257a42;

  /* UI element colors */
  --nc-border: #dedfdb;
  --nc-button-border: #ccceca;
  --nc-button-bg: var(--nc-bg-quaternary);
  --nc-button-hover: #f2f3f0;
  --nc-button-active: var(--nc-bg);
  --nc-input-bg: var(--nc-bg-quaternary);
  --nc-card-bg: var(--nc-bg-quaternary);
  --nc-card-nested-bg: var(--nc-bg-tertiary);
  --nc-scrollbar-thumb: rgba(34, 36, 34, 0.16);
  --nc-scrollbar-thumb-hover: rgba(34, 36, 34, 0.30);
}`}
                </div>
            </section>
        </>
    )
}

function ColorSwatch({ variable, label }: { variable: string; label: string }) {
    return (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '8px 12px',
            borderRadius: '8px',
            border: '1px solid var(--nc-border)',
            background: 'var(--nc-card-bg)'
        }}>
            <div
                style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '6px',
                    background: `var(${variable})`,
                    border: '1px solid var(--nc-border)',
                    flexShrink: 0,
                }}
            />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', minWidth: 0 }}>
                <span style={{ fontSize: '13px', fontWeight: 500 }}>{label}</span>
                <code style={{ fontSize: '11px' }}>{variable}</code>
            </div>
        </div>
    )
}
