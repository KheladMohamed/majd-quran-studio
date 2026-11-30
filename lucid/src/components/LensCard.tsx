import React from 'react';
import css from './LensCard.module.css';
import { LeftArrow, RightArrow } from './Icons';

export function LensCard() {
  return (
    <aside className={css.card} data-reveal="card">
      <div className={css.header}>
        <div className={css.title}>What you can clarify</div>
        <div className={css.rule}></div>
        <div className={css.controls}>
          <div className={css.signal}>
            <div className={css.signalIndex}>01</div>
            <div className={css.signalText}>Signals aligned</div>
          </div>
          <div className={css.btns}>
            <button className={css.btn} aria-label="Previous">
              <LeftArrow className={css.btnIcon} />
            </button>
            <button className={css.btn} aria-label="Next">
              <RightArrow className={css.btnIcon} />
            </button>
          </div>
        </div>
      </div>

      <div className={css.content}>
        <div className={css.visual}>
          <svg className={css.svg} viewBox="0 0 175.694 175.694">
            <circle cx="87.847" cy="87.847" r="87.847" fill="var(--glass-button)" />
            <defs>
              <linearGradient id="ringGrad" gradientUnits="userSpaceOnUse" x1="87.8473" y1="0" x2="19.1388" y2="27.334" gradientTransform="rotate(90 87.847 87.847)">
                <stop offset="0%" stopColor="var(--blue)" />
                <stop offset="100%" stopColor="var(--blue-deep)" />
              </linearGradient>
            </defs>
            <circle 
              cx="87.847" cy="87.847" r="85.29" 
              fill="none" 
              stroke="url(#ringGrad)" 
              strokeWidth="5.12" 
              strokeLinecap="butt"
              transform="rotate(-90 87.847 87.847)"
              className={css.ring}
              data-ring
            />
          </svg>
          <div className={css.scoreBox}>
            <div className={css.scoreVal}>87</div>
            <div className={css.scoreLabel}>Clarity Score</div>
          </div>
        </div>

        <dl className={css.metrics}>
          <div className={css.metricRow}>
            <dt className={css.metricLabel}>Strategy</dt>
            <dd className={css.metricVal}>+12%</dd>
          </div>
          <div className={css.metricRow}>
            <dt className={css.metricLabel}>Operations</dt>
            <dd className={css.metricVal}>+9%</dd>
          </div>
          <div className={css.metricRow}>
            <dt className={css.metricLabel}>Product</dt>
            <dd className={css.metricVal}>+18%</dd>
          </div>
        </dl>
      </div>
    </aside>
  );
}
