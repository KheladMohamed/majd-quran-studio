import React from 'react';
import css from './Hero.module.css';
import { Chars } from './Chars';
import { LensCard } from './LensCard';
import { UpRightArrow } from './Icons';

export function Hero() {
  return (
    <section className={css.hero} id="top">
      <h1 className={css.headline} aria-label="See Beyond What’s Unclear" data-reveal="headline">
        <span className={css.hLine} aria-hidden data-line>
          <Chars text="See " />
          <Chars as="span" text="Beyond" className={css.serifSpan} />
        </span>
        <span className={`${css.hLine} ${css.hLine2}`} aria-hidden data-line>
          <Chars text="What’s Unclear" />
        </span>
      </h1>

      <div className={css.lead} data-reveal="lead">
        <p>Business decisions rarely fail because information is missing.</p>
        <div className={css.leadGap}></div>
        <p>They fail because everything appears equally important. Clarity reveals what deserves attention.</p>
      </div>

      <div className={css.demoRow}>
        <a href="#" className={css.demoLink} data-reveal="demo">
          <div className={css.demoPill}>Watch Demo</div>
          <div className={css.demoCircle}>
            <UpRightArrow className={css.demoIcon} />
          </div>
        </a>
      </div>

      <LensCard />

      <a href="#clarity" className={css.discover} data-reveal="discover">
        <div className={css.discoverPill}>↓</div>
        <div className={css.discoverText}>Discover more</div>
      </a>
    </section>
  );
}
