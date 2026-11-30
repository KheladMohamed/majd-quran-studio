import React, { useId } from 'react';
import css from './StatCard.module.css';

type StatCardProps = {
  value: string;
  text: string;
  index: string;
  isBlue?: boolean;
};

export function StatCard({ value, text, index, isBlue }: StatCardProps) {
  const id = useId();
  const textColor = isBlue ? 'var(--white)' : 'var(--graphite)';
  
  return (
    <div className={css.wrapper} data-reveal="clarity-card">
      <div className={css.card} style={{ '--cu': 'var(--u)' } as React.CSSProperties}>
        <style dangerouslySetInnerHTML={{__html: `
          @media (max-width: 1023px) {
            #card-${id} { --cu: calc(100cqw / 448); }
          }
        `}} />
        <div id={`card-${id}`} style={{ width: '100%', height: '100%' }}>
          <svg className={css.svg} viewBox="0 0 448 403" preserveAspectRatio="none">
            <defs>
              <linearGradient id={`grad-${id}`} gradientUnits="userSpaceOnUse" 
                x1="224" y1="0" 
                x2={isBlue ? "253.204" : "224"} 
                y2={isBlue ? "400.872" : "403"}>
                <stop offset="0%" stopColor={isBlue ? 'var(--blue)' : 'var(--card-top)'} />
                <stop offset="100%" stopColor={isBlue ? 'var(--blue-pale)' : 'var(--card-bottom)'} />
              </linearGradient>
            </defs>
            <path 
              d="M0 28C0 12.536 12.536 0 28 0H345.455C352.252 0 358.817 2.472 363.925 6.956L438.47 72.386C444.527 77.702 448 85.37 448 93.43V375C448 390.464 435.464 403 420 403H102.545C95.748 403 89.183 400.528 84.075 396.044L9.53 330.614C3.473 325.298 0 317.63 0 309.57V28Z"
              fill={`url(#grad-${id})`}
            />
          </svg>
          <div className={css.value} style={{ color: textColor }}>{value}</div>
          <div className={css.text} style={{ color: textColor }}>{text}</div>
          <div className={css.index} style={{ color: textColor }}>{index}</div>
        </div>
      </div>
    </div>
  );
}
