import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Nav } from './Nav';
import { Hero } from './Hero';
import { Clarity } from './Clarity';
import { Scene } from './Scene';
import { Preloader } from './Preloader';
import { loadImages, LoadState } from '../lib/loadImages';

export function Page() {
  const [urls, setUrls] = useState<string[]>([]);
  const [nightBitmap, setNightBitmap] = useState<ImageBitmap | null>(null);
  const [showPreloader, setShowPreloader] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  
  const loadState = useRef<LoadState>({ loaded: 0, ready: false, shown: 0, expand: 1 });
  
  const sceneRef = useRef<HTMLDivElement>(null);
  const clarityRef = useRef<HTMLElement>(null);
  
  const [wiped, setWiped] = useState(false);

  useEffect(() => {
    history.scrollRestoration = 'manual';
    scrollTo(0, 0);
    document.documentElement.style.overflow = 'hidden';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    loadImages(
      [
        'https://assets.uberdesigner.ai/lucid/night.webp',
        'https://assets.uberdesigner.ai/lucid/hand.webp',
        'https://assets.uberdesigner.ai/lucid/day.webp'
      ],
      loadState,
      (night, hand, bitmap) => {
        setUrls([night, hand, '']);
        setNightBitmap(bitmap);
        if (!prefersReducedMotion) {
          setShowPreloader(true);
        }
      },
      (allUrls) => {
        setUrls(allUrls);
        if (prefersReducedMotion) {
          setIsReady(true);
        }
      },
      () => {
        setIsReady(true);
      }
    );
  }, []);

  useEffect(() => {
    if (!wiped && !isReady) return;
    
    let ctx = gsap.context(() => {
      const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (isReduced) {
        document.documentElement.style.overflow = '';
        if (sceneRef.current) sceneRef.current.style.opacity = '1';
        if (sceneRef.current) sceneRef.current.style.setProperty('--sun', '1');
        
        const rings = document.querySelectorAll('[data-ring]');
        rings.forEach(r => {
          const l = 2 * Math.PI * 85.29;
          (r as SVGElement).style.strokeDasharray = `${l * 0.87} ${l}`;
        });

        gsap.to('[data-reveal]:not([data-reveal^="clarity-"])', {
          opacity: 1,
          duration: 0.4,
          ease: 'power1.out',
          clearProps: 'all'
        });
        return;
      }

      // M2 · Intro
      const tl = gsap.timeline({
        onComplete: () => {
          document.documentElement.style.overflow = '';
          setShowPreloader(false);
        }
      });

      // 0.00
      tl.to('[data-hand]', { y: '+=900', duration: 0.55, ease: 'power2.in' }, 0);
      
      // 0.10
      tl.to('[data-counter]', { opacity: 0, duration: 0.35, ease: 'power1.in' }, 0.10);
      
      // 0.20
      tl.fromTo('[data-reveal="nav"]', 
        { opacity: 0, filter: 'blur(8px)' },
        { opacity: 1, filter: 'blur(0px)', duration: 0.5, ease: 'power2.out', clearProps: 'filter' },
        0.20
      );

      // 0.30 expand patch
      tl.to(loadState.current, { expand: 7, duration: 0.7, ease: 'power2.in' }, 0.30);

      // 0.75 headline
      tl.set('[data-reveal="headline"]', { opacity: 1 }, 0.75);
      const lines = gsap.utils.toArray('[data-reveal="headline"] [data-line]');
      lines.forEach((line: any) => {
        const chars = line.querySelectorAll('[data-char]');
        tl.fromTo(chars, 
          { opacity: 0, filter: 'blur(18px)', xPercent: -30 },
          { opacity: 1, filter: 'blur(0px)', xPercent: 0, duration: 0.8, ease: 'power2.out', stagger: 0.035, clearProps: 'filter,transform' },
          0.75
        );
      });

      // 1.30 lead
      tl.fromTo('[data-reveal="lead"]', 
        { opacity: 0, filter: 'blur(10px)' },
        { opacity: 1, filter: 'blur(0px)', duration: 0.6, ease: 'power2.out', clearProps: 'filter' },
        1.30
      );

      // 1.50 demo
      tl.fromTo('[data-reveal="demo"]', 
        { opacity: 0, filter: 'blur(10px)' },
        { opacity: 1, filter: 'blur(0px)', duration: 0.6, ease: 'power2.out', clearProps: 'filter' },
        1.50
      );

      // 1.60 glow
      tl.to('[data-glow]', { opacity: 1, duration: 0.45, ease: 'power1.out' }, 1.60);
      tl.to('[data-glow]', { opacity: 0, duration: 0.9, ease: 'power1.inOut' }, 2.05);

      // 1.75 sun
      tl.to(sceneRef.current, { '--sun': 1, duration: 1.1, ease: 'power2.inOut' }, 1.75);

      // 1.90 card
      tl.fromTo('[data-reveal="card"]',
        { opacity: 0, filter: 'blur(10px)', yPercent: 6 },
        { opacity: 1, filter: 'blur(0px)', yPercent: 0, duration: 0.7, ease: 'power2.out', clearProps: 'filter' },
        1.90
      );

      // 1.95 discover
      tl.fromTo('[data-reveal="discover"]',
        { opacity: 0, filter: 'blur(10px)' },
        { opacity: 1, filter: 'blur(0px)', duration: 0.6, ease: 'power2.out', clearProps: 'filter' },
        1.95
      );

      // 2.10 ring
      const ring = document.querySelector('[data-ring]') as SVGElement;
      if (ring) {
        tl.set(ring, { strokeDasharray: '0 535.89' }, 0);
        const obj = { val: 0 };
        tl.to(obj, {
          val: 87, duration: 1.2, ease: 'power2.out',
          onUpdate: () => {
            const l = 2 * Math.PI * 85.29;
            ring.style.strokeDasharray = `${l * (obj.val / 100)} ${l}`;
          }
        }, 2.10);
      }
    });

    return () => ctx.revert();
  }, [wiped, isReady]);

  // M3 & M4
  useEffect(() => {
    let played = false;
    let observers: IntersectionObserver[] = [];
    
    function onScroll() {
      if (!clarityRef.current) return;
      const H = window.innerHeight;
      const top = clarityRef.current.getBoundingClientRect().top;
      
      // Theme
      if (top <= H * 0.1) {
        setTheme('light');
      } else {
        setTheme('dark');
      }
      
      // M4 Reveal
      if (top <= H * 0.1 && !played) {
        played = true;
        const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (isReduced) {
          gsap.to('[data-reveal^="clarity-"]', { opacity: 1, duration: 0.4, ease: 'power1.out', clearProps: 'all' });
          return;
        }

        const tl = gsap.timeline();
        
        // headline
        tl.set('[data-reveal="clarity-headline"]', { opacity: 1 }, 0);
        const lines = gsap.utils.toArray('[data-reveal="clarity-headline"] [data-line]');
        lines.forEach((line: any) => {
          const chars = line.querySelectorAll('[data-char]');
          tl.fromTo(chars, 
            { opacity: 0, filter: 'blur(18px)', xPercent: -30 },
            { opacity: 1, filter: 'blur(0px)', xPercent: 0, duration: 0.8, ease: 'power2.out', stagger: 0.035, clearProps: 'filter,transform' },
            0
          );
        });

        // text
        tl.fromTo('[data-reveal="clarity-text"]', 
          { opacity: 0, filter: 'blur(10px)' },
          { opacity: 1, filter: 'blur(0px)', duration: 0.6, ease: 'power2.out', clearProps: 'filter' },
          0.45
        );

        // cards
        const cards = gsap.utils.toArray('[data-reveal="clarity-card"]');
        let delays = [0.6, 0.8, 1.0];
        let idx = 0;

        cards.forEach((card: any) => {
          const r = card.getBoundingClientRect();
          if (r.top < H) {
            tl.fromTo(card,
              { opacity: 0, y: 40 },
              { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', clearProps: 'transform' },
              delays[idx++] || 1.0
            );
          } else {
            const obs = new IntersectionObserver(entries => {
              if (entries[0].isIntersecting) {
                obs.disconnect();
                gsap.fromTo(card,
                  { opacity: 0, y: 40 },
                  { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', clearProps: 'transform' }
                );
              }
            });
            obs.observe(card);
            observers.push(obs);
          }
        });
      }
    }
    
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();
    
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      observers.forEach(o => o.disconnect());
    };
  }, []);

  return (
    <>
      <Scene nightUrl={urls[0]} dayUrl={urls[2]} sceneRef={sceneRef} clarityRef={clarityRef} />
      
      {showPreloader && nightBitmap && (
        <Preloader 
          handUrl={urls[1]} 
          nightBitmap={nightBitmap} 
          state={loadState} 
          onWiped={() => setWiped(true)} 
        />
      )}
      
      <Nav theme={theme} />
      
      <main>
        <Hero />
        <Clarity ref={clarityRef} />
      </main>
    </>
  );
}
