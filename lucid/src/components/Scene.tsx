import React, { useEffect, useRef, useState } from 'react';
import css from './Scene.module.css';

type SceneProps = {
  nightUrl: string;
  dayUrl: string;
  sceneRef: React.RefObject<HTMLDivElement | null>;
  clarityRef: React.RefObject<HTMLElement | null>;
};

function order(n: number): number[] {
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const ranks = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [ranks[i], ranks[j]] = [ranks[j], ranks[i]];
  }
  return ranks;
}

export const Scene = ({ nightUrl, dayUrl, sceneRef, clarityRef }: SceneProps) => {
  const probeRef = useRef<HTMLDivElement>(null);
  const tilesWrapperRef = useRef<HTMLDivElement>(null);
  const [tiles, setTiles] = useState<{ id: number; style: React.CSSProperties }[]>([]);
  const ranksRef = useRef<number[]>([]);
  const tileRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    function buildGrid() {
      if (!probeRef.current || !tilesWrapperRef.current) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const u100 = probeRef.current.getBoundingClientRect().width;
      const u = u100 / 100;
      
      const tileSize = w >= 1024 ? 180 * u : 104 * u;
      const cols = Math.ceil(w / tileSize);
      const rows = Math.ceil(h / tileSize);
      
      const newTiles = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const left = Math.round(c * tileSize);
          const top = Math.round(r * tileSize);
          const width = Math.round((c + 1) * tileSize) - left;
          const height = Math.round((r + 1) * tileSize) - top;
          newTiles.push({
            id: r * cols + c,
            style: { left, top, width, height }
          });
        }
      }
      ranksRef.current = order(newTiles.length);
      setTiles(newTiles);
      tileRefs.current = newTiles.map(() => null);
    }
    
    buildGrid();
    window.addEventListener('resize', buildGrid);
    return () => window.removeEventListener('resize', buildGrid);
  }, []);

  useEffect(() => {
    function onScroll() {
      if (!clarityRef.current || ranksRef.current.length === 0) return;
      const sectionTop = clarityRef.current.getBoundingClientRect().top;
      const q = Math.max(0, Math.min(1, 1 - sectionTop / window.innerHeight));
      const n = ranksRef.current.length;
      const div = Math.max(1, n - 1);
      
      for (let i = 0; i < n; i++) {
        const el = tileRefs.current[i];
        if (!el) continue;
        const start = 0.2 + (0.55 * ranksRef.current[i]) / div;
        const opacity = Math.max(0, Math.min(1, (q - start) / 0.15));
        el.style.opacity = String(opacity);
      }
    }
    
    // M5 update loop
    let frame: number;
    function loop() {
      onScroll();
      frame = requestAnimationFrame(loop);
    }
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [clarityRef, tiles]);

  return (
    <div className={css.scene} ref={sceneRef}>
      {nightUrl && <img src={nightUrl} alt="" className={css.img} />}
      {dayUrl && <img src={dayUrl} alt="" className={`${css.img} ${css.day}`} />}
      <div className={css.glow} data-glow></div>
      <div className={css.shade}></div>
      <div className={css.tiles} ref={tilesWrapperRef}>
        {tiles.map((t, i) => (
          <div
            key={t.id}
            ref={el => (tileRefs.current[i] = el)}
            className={css.tile}
            style={t.style}
          />
        ))}
      </div>
      <div className={css.probe} ref={probeRef}></div>
    </div>
  );
};
