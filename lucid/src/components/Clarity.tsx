import React from 'react';
import css from './Clarity.module.css';
import { Chars } from './Chars';
import { StatCard } from './StatCard';

export const Clarity = React.forwardRef<HTMLElement, {}>(({}, ref) => {
  return (
    <section className={css.section} id="clarity" ref={ref}>
      <h2 className={css.headline} aria-label="From Uncertainty to Direction" data-reveal="clarity-headline">
        <span className={css.hLine} aria-hidden data-line>
          <Chars text="From " />
          <Chars as="span" text="Uncertainty" className={css.serifSpan} />
        </span>
        <span className={`${css.hLine} ${css.sky}`} aria-hidden data-line>
          <Chars text="to Direction" />
        </span>
      </h2>

      <p className={css.paragraph} data-reveal="clarity-text">
        Clarity transforms fragmented reports, market shifts, customer behavior, and internal signals into one understandable picture. Instead of generating more dashboards, it creates confidence behind every decision.
      </p>

      <div className={css.cards}>
        <StatCard 
          value="73%" 
          text="Teams spend less time debating assumptions and more time acting on shared priorities." 
          index="01" 
        />
        <StatCard 
          value="3.4×" 
          text="Surface the few variables that actually matter and reduce weeks of analysis to hours." 
          index="02" 
        />
        <StatCard 
          value="91%" 
          text="Replace fragmented reports with one clear decision layer everyone can trust and follow." 
          index="03" 
          isBlue={true} 
        />
      </div>
    </section>
  );
});
