import { useCallback, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

import { POPUP_CONFIG } from '../config/popupConfig';
import './FestivalWishesPopup.css';

type PopupPhase = 'idle' | 'opening' | 'visible' | 'closing' | 'done';

type FireworkParticle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  gravity: number;
};

const SESSION_KEY = `sahaja_image_popup_${POPUP_CONFIG.image}`;

const FIREWORK_COLORS = [
  '#FFD166',
  '#FF70A6',
  '#7DD3FC',
  '#C4B5FD',
  '#86EFAC',
  '#FFFFFF',
  '#FFB86B',
];

// Get today's date using India timezone.
function getTodayInIndia(): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: POPUP_CONFIG.timezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());

  const year = parts.find(p => p.type === 'year')?.value;
  const month = parts.find(p => p.type === 'month')?.value;
  const day = parts.find(p => p.type === 'day')?.value;

  return `${year}-${month}-${day}`;
}

// Extract campaign date from image filename.
function getCampaignStartDate(): string | null {
  const filename = POPUP_CONFIG.image.split('/').pop() ?? '';

  const match = filename.match(
    /^(\d{4}-\d{2}-\d{2})\.(webp|png|jpg|jpeg)$/i
  );

  if (!match) return null;

  const date = new Date(`${match[1]}T00:00:00Z`);

  if (
    Number.isNaN(date.getTime()) ||
    date.toISOString().slice(0, 10) !== match[1]
  ) {
    return null;
  }

  return match[1];
}

// Popup is active for 3 calendar days, including campaign date.
function isPopupActive(): boolean {
  if (!POPUP_CONFIG.enabled || !POPUP_CONFIG.image) {
    return false;
  }

  const startDate = getCampaignStartDate();

  if (!startDate) return false;

  const start = new Date(`${startDate}T00:00:00Z`);
  start.setUTCDate(start.getUTCDate() + 3);

  const endExclusive = start.toISOString().slice(0, 10);
  const today = getTodayInIndia();

  return today >= startDate && today < endExclusive;
}

const REDUCED_MOTION_DURATION_MS = 250;

function readSessionShown(key: string): boolean {
  try {
    return window.sessionStorage.getItem(key) === '1';
  } catch {
    return false;
  }
}

function writeSessionShown(key: string): void {
  try {
    window.sessionStorage.setItem(key, '1');
  } catch {
    // Ignore storage errors when browser storage is restricted
  }
}

function checkReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function FestivalWishesPopup() {
  const [phase, setPhase] = useState<PopupPhase>('idle');
  const [reducedMotion] = useState<boolean>(() => checkReducedMotion());

  const timerRef = useRef<number | null>(null);
  const fireworksCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  // Close popup manually.
  const closePopup = useCallback(() => {
    clearTimer();

    setPhase(previous =>
      previous === 'opening' || previous === 'visible'
        ? 'closing'
        : previous
    );
  }, [clearTimer]);

  // Check campaign and preload image.
  useEffect(() => {
    if (!isPopupActive() || readSessionShown(SESSION_KEY)) {
      setPhase('done');
      return;
    }

    let cancelled = false;
    const image = new Image();

    image.onload = () => {
      if (cancelled) return;

      writeSessionShown(SESSION_KEY);
      setPhase('opening');
    };

    image.onerror = () => {
      if (!cancelled) {
        setPhase('done');
      }
    };

    image.src = POPUP_CONFIG.image;

    return () => {
      cancelled = true;
      image.onload = null;
      image.onerror = null;
    };
  }, []);

  // Opening: 500ms | Visible: 2000ms | Closing: 500ms.
  // Total automatic popup duration: 3000ms (reduced-motion: 250ms open/close).
  useEffect(() => {
    clearTimer();

    const transitionDuration = reducedMotion
      ? REDUCED_MOTION_DURATION_MS
      : 500;

    if (phase === 'opening') {
      timerRef.current = window.setTimeout(() => {
        setPhase('visible');
      }, transitionDuration);
    }

    if (phase === 'visible') {
      timerRef.current = window.setTimeout(() => {
        setPhase('closing');
      }, 2000);
    }

    if (phase === 'closing') {
      timerRef.current = window.setTimeout(() => {
        setPhase('done');
      }, transitionDuration);
    }

    return clearTimer;
  }, [phase, reducedMotion, clearTimer]);

  // Fireworks animation (disabled when user prefers reduced motion).
  const isPopupPlaying =
    !reducedMotion &&
    (phase === 'opening' ||
      phase === 'visible' ||
      phase === 'closing');

  useEffect(() => {
    if (!isPopupPlaying) return;

    const canvas = fireworksCanvasRef.current;
    const context = canvas?.getContext('2d');

    if (!canvas || !context) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationFrame = 0;

    const particles: FireworkParticle[] = [];

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;

      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.75);

      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);

      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Create one colourful firework burst.
    const createBurst = (centerX: number, centerY: number) => {
      const color =
        FIREWORK_COLORS[
          Math.floor(Math.random() * FIREWORK_COLORS.length)
        ];

      const particleCount = width < 600 ? 42 : 64;

      for (let i = 0; i < particleCount; i++) {
        const angle =
          (Math.PI * 2 * i) / particleCount +
          (Math.random() - 0.5) * 0.16;

        const speed = 1.2 + Math.random() * 4.2;
        const life = 48 + Math.random() * 20;

        particles.push({
          x: centerX,
          y: centerY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life,
          maxLife: life,
          size: 0.8 + Math.random() * 1.5,
          color:
            Math.random() > 0.72
              ? FIREWORK_COLORS[
                  Math.floor(Math.random() * FIREWORK_COLORS.length)
                ]
              : color,
          gravity: 0.035 + Math.random() * 0.035,
        });
      }
    };

    // Burst locations spread around the popup.
    const getBurstTargets = () => [
      { x: width * 0.14, y: height * 0.19 },
      { x: width * 0.86, y: height * 0.21 },
      { x: width * 0.13, y: height * 0.78 },
      { x: width * 0.87, y: height * 0.77 },
      { x: width * 0.5, y: height * 0.12 },
    ];

    // Five bursts across the 3-second popup.
    const burstTimes = [100, 600, 1100, 1550, 1900];

    let nextBurst = 0;
    const startTime = performance.now();
    let previousTime = startTime;

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const delta = Math.min((now - previousTime) / 16.67, 2);

      previousTime = now;

      context.clearRect(0, 0, width, height);
      context.globalCompositeOperation = 'lighter';

      const targets = getBurstTargets();

      while (
        nextBurst < burstTimes.length &&
        elapsed >= burstTimes[nextBurst]
      ) {
        const target = targets[nextBurst % targets.length];

        const offsetX = (Math.random() - 0.5) * 35;
        const offsetY = (Math.random() - 0.5) * 35;

        createBurst(
          target.x + offsetX,
          target.y + offsetY
        );

        nextBurst++;
      }

      // Draw and update individual sparks.
      for (let i = particles.length - 1; i >= 0; i--) {
        const particle = particles[i];

        particle.x += particle.vx * delta;
        particle.y += particle.vy * delta;

        particle.vx *= Math.pow(0.985, delta);
        particle.vy *= Math.pow(0.985, delta);
        particle.vy += particle.gravity * delta;

        particle.life -= delta;

        if (particle.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        const opacity = Math.max(
          0,
          particle.life / particle.maxLife
        );

        context.globalAlpha = opacity;
        context.strokeStyle = particle.color;
        context.fillStyle = particle.color;
        context.lineWidth = particle.size;
        context.lineCap = 'round';

        // Glowing spark trail.
        context.beginPath();
        context.moveTo(particle.x, particle.y);
        context.lineTo(
          particle.x - particle.vx * 2.5,
          particle.y - particle.vy * 2.5
        );
        context.stroke();

        // Bright particle centre.
        context.beginPath();
        context.arc(
          particle.x,
          particle.y,
          particle.size,
          0,
          Math.PI * 2
        );
        context.fill();
      }

      context.globalAlpha = 1;
      context.globalCompositeOperation = 'source-over';

      animationFrame = window.requestAnimationFrame(animate);
    };

    animationFrame = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener('resize', resizeCanvas);
      context.clearRect(0, 0, width, height);
    };
  }, [isPopupPlaying]);

  // Close popup using Escape key.
  useEffect(() => {
    if (phase !== 'opening' && phase !== 'visible') {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closePopup();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [phase, closePopup]);

  if (phase === 'idle' || phase === 'done') {
    return null;
  }

  return (
    <div
      className="festival-popup-root"
      role="dialog"
      aria-modal="true"
      aria-label="Sahaja Solar greeting"
    >
      {/* Fireworks behind the popup card (omitted for reduced-motion users) */}
      {!reducedMotion && (
        <canvas
          ref={fireworksCanvasRef}
          className="festival-fireworks-canvas"
          aria-hidden="true"
        />
      )}

      {/* Background overlay */}
      <div
        className={`festival-popup-overlay festival-overlay-${phase}`}
        onClick={closePopup}
      />

      {/* Popup card */}
      <div className={`festival-popup-card festival-card-${phase}`}>
        <button
          type="button"
          onClick={closePopup}
          className="festival-popup-close"
          aria-label="Close popup"
        >
          <X size={21} />
        </button>

        <img
          src={POPUP_CONFIG.image}
          alt={POPUP_CONFIG.alt}
          decoding="async"
          className="festival-popup-image"
        />
      </div>
    </div>
  );
}