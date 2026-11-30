import React from 'react';
import css from './Nav.module.css';
import { UpRightArrow } from './Icons';

export function Nav({ theme }: { theme: 'light' | 'dark' }) {
  return (
    <nav className={css.navRow} data-theme={theme} data-reveal="nav">
      <a href="#top" className={css.logoBox} aria-label="Home">
        <img src="https://assets.uberdesigner.ai/lucid/logo.svg" alt="" className={`${css.logo} ${css.logoWhite}`} />
        <img src="https://assets.uberdesigner.ai/lucid/logo-dark.svg" alt="" className={`${css.logo} ${css.logoDark}`} />
      </a>

      <div className={css.pill}>
        {['Main', 'Experience', 'Destinations', 'Voyages', 'Journal'].map(label => (
          <a key={label} href="#" className={css.link}>{label}</a>
        ))}
      </div>

      <div className={css.schedule}>
        <a href="#" className={css.scheduleGroup}>
          <div className={css.scheduleLabel}>Look at schedule</div>
          <div className={css.scheduleBtn}>
            <UpRightArrow className={css.scheduleBtnIcon} />
          </div>
        </a>
      </div>
    </nav>
  );
}
