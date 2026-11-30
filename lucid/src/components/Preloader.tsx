import React, { useEffect, useRef } from 'react';
import css from './Preloader.module.css';
import gsap from 'gsap';
import { LoadState } from '../lib/loadImages';

type PreloaderProps = {
  handUrl: string;
  nightBitmap: ImageBitmap;
  state: React.MutableRefObject<LoadState>;
  onWiped: () => void;
};

const PATH = "M919.486 547.507C899.916 481.274 1030.31 451.248 1074.72 498.165C1090.28 514.612 1103.31 591.523 1019.5 625.5C927 663 762.922 637.74 788.275 514.612C804.037 438.067 910.59 386.617 961.741 377.257C1088.06 354.142 1125.09 413.127 1153 440.379C1230.39 515.943 1236.2 660.976 992.431 730.647C831.999 776.5 631.999 620.5 754 448.5";
const CENTER = { x: 958, y: 555 };
const RES = 0.5;

function smoothstep(t: number) {
  const x = Math.max(0, Math.min(1, t));
  return x * x * (3 - 2 * x);
}

export function Preloader({ handUrl, nightBitmap, state, onWiped }: PreloaderProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const compRef = useRef<HTMLDivElement>(null);
  const handPosRef = useRef<HTMLDivElement>(null);
  const handInnerRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLSpanElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const sceneWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx = canvasRef.current?.getContext('2d', { willReadFrequently: true });
    if (!ctx || !canvasRef.current || !compRef.current || !handPosRef.current || !pathRef.current) return;
    
    const canvas = canvasRef.current;
    const comp = compRef.current;
    const handPos = handPosRef.current;
    const svgPath = pathRef.current;
    
    const length = svgPath.getTotalLength();
    let fogBase: HTMLCanvasElement;
    let f = { s: 1, ox: 0, oy: 0 };
    
    function resize() {
      const W = window.innerWidth;
      const H = window.innerHeight;
      f.s = Math.max(W / 1920, H / 1080);
      f.ox = (W - 1920 * f.s) / 2;
      f.oy = (H - 1080 * f.s) / 2;
      comp.style.transform = `translate(${f.ox}px, ${f.oy}px) scale(${f.s})`;
      
      canvas.width = W * RES;
      canvas.height = H * RES;
      
      fogBase = document.createElement('canvas');
      fogBase.width = canvas.width;
      fogBase.height = canvas.height;
      const bCtx = fogBase.getContext('2d')!;
      
      const blurRadius = 17.3 * f.s * RES;
      const extra = blurRadius * 3;
      
      const dw = canvas.width + extra * 2;
      const dh = canvas.height + extra * 2;
      const dx = -extra;
      const dy = -extra;
      
      bCtx.filter = `blur(${blurRadius}px)`;
      bCtx.drawImage(nightBitmap, dx, dy, dw, dh);
      bCtx.filter = 'none';
      
      bCtx.fillStyle = 'rgba(217, 217, 217, 0.15)';
      bCtx.fillRect(0, 0, canvas.width, canvas.height);
      
      const grain = bCtx.createImageData(canvas.width, canvas.height);
      const d = grain.data;
      for (let i = 0; i < d.length; i += 4) {
        if (Math.random() < 0.5) {
          d[i] = d[i+1] = d[i+2] = 255;
          d[i+3] = Math.round(255 * 0.1);
        }
      }
      const grainC = document.createElement('canvas');
      grainC.width = canvas.width;
      grainC.height = canvas.height;
      grainC.getContext('2d')!.putImageData(grain, 0, 0);
      
      bCtx.filter = `blur(${4.2 * f.s * RES}px)`;
      bCtx.drawImage(grainC, 0, 0);
      bCtx.filter = 'none';
    }
    
    resize();
    window.addEventListener('resize', resize);
    
    // Animation start
    const tl = gsap.timeline();
    tl.to(sceneWrapperRef.current, { opacity: 1, duration: 0.6, ease: 'power1.out' }, 0);
    tl.fromTo(handInnerRef.current, 
      { y: 160, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' },
      0
    );
    tl.to(shadowRef.current, { opacity: 1, duration: 0.3 }, 0.4);
    
    let startTime = performance.now();
    let frame: number;
    let wipeStarted = false;
    let calledOnWiped = false;
    
    function draw() {
      const now = performance.now();
      const elapsed = (now - startTime) / 1000;
      
      if (elapsed > 0.8) {
        if (!wipeStarted) {
          wipeStarted = true;
        }
        const wipeTime = elapsed - 0.8;
        let speed = 0;
        if (wipeTime < 0.35) {
          speed = (wipeTime / 0.35) * (1 / 1.2);
        } else {
          speed = 1 / 1.2;
        }
        
        let dt = Math.min(0.1, 1/60);
        const w = state.current;
        let nextShown = w.shown + speed * dt;
        
        const limit = w.ready ? 1 : w.loaded * 0.9;
        if (nextShown > limit) nextShown = limit;
        w.shown = nextShown;
        
        if (w.shown >= 1 && w.ready && !calledOnWiped) {
          calledOnWiped = true;
          onWiped();
        }
      }
      
      const w = state.current;
      if (counterRef.current) {
        const pct = Math.round(w.shown * 100);
        counterRef.current.textContent = pct < 10 ? `0${pct}%` : `${pct}%`;
      }
      
      if (canvas.width > 0 && canvas.height > 0) {
        const drawn = w.shown * length;
        const p = svgPath.getPointAtLength(drawn);
        handPos.style.transform = `translate(${p.x - 276.9}px, ${p.y - 66.2}px)`;
        
        const e = w.expand;
        ctx!.setTransform(1, 0, 0, 1, 0, 0);
        ctx!.globalCompositeOperation = "source-over";
        ctx!.clearRect(0, 0, canvas.width, canvas.height);
        if (fogBase) {
          ctx!.drawImage(fogBase, 0, 0, canvas.width, canvas.height);
        }
        
        if (drawn > 0.5) {
          const k = f.s * e * RES;
          ctx!.setTransform(k, 0, 0, k, (f.ox + f.s * CENTER.x * (1 - e)) * RES, (f.oy + f.s * CENTER.y * (1 - e)) * RES);
          ctx!.globalCompositeOperation = "destination-out";
          ctx!.lineCap = "round";
          ctx!.lineJoin = "round";
          ctx!.lineWidth = 300 * (0.35 + 0.65 * smoothstep(w.shown / 0.2));
          ctx!.setLineDash([drawn, length + 1]);
          ctx!.shadowColor = "#000";
          ctx!.shadowBlur = 4.2 * 2 * k;
          ctx!.stroke(new Path2D(PATH));
          ctx!.setLineDash([]);
          ctx!.shadowBlur = 0;
        }
      }
      
      frame = requestAnimationFrame(draw);
    }
    
    frame = requestAnimationFrame(draw);
    
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(frame);
      tl.kill();
    };
  }, [nightBitmap, onWiped, state]);

  return (
    <div className={css.layer} aria-hidden>
      <div className={css.sceneWrapper} ref={sceneWrapperRef}>
        <canvas className={css.canvas} ref={canvasRef} />
        <div className={css.comp} ref={compRef}>
          <div className={css.handPos} ref={handPosRef}>
            <div className={css.handInner} ref={handInnerRef} data-hand>
              <img src={handUrl} alt="" className={css.handImg} />
              <span className={css.shadow} ref={shadowRef} data-press></span>
            </div>
          </div>
        </div>
      </div>
      
      <p className={css.counter} data-counter>
        [<span className={css.percent} ref={counterRef}>00%</span>]
      </p>
      
      <svg className={css.svgPath}>
        <path ref={pathRef} d={PATH} />
      </svg>
    </div>
  );
}
