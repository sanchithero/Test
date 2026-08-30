'use client';
import { useRef, useEffect, useState, useCallback } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { FRAME_COUNT, getFramePath } from '../lib/products';
import styles from './HeroCanvas.module.css';

interface HeroCanvasProps {
  onExploreClick: () => void;
  onShopClick: () => void;
}

export default function HeroCanvas({ onExploreClick, onShopClick }: HeroCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loadedCount, setLoadedCount] = useState<number>(0);
  const [isReady, setIsReady] = useState<boolean>(false);
  const currentFrameRef = useRef<number>(1);
  const animFrameIdRef = useRef<number>(0);

  // Scroll tracking across the container height (300vh for smooth scrub)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.0001,
  });

  // Preload initial critical frames first, then load remainder progressively
  useEffect(() => {
    let isMounted = true;
    const imgArray: HTMLImageElement[] = new Array(FRAME_COUNT);
    let loaded = 0;

    // Load step 1: Load every 4th frame for instant interactivity
    const priorityIndices: number[] = [];
    for (let i = 1; i <= FRAME_COUNT; i += 4) {
      priorityIndices.push(i);
    }
    // Then the rest
    for (let i = 1; i <= FRAME_COUNT; i++) {
      if (i % 4 !== 1) priorityIndices.push(i);
    }

    let loadedPriority = 0;
    const totalPriority = Math.ceil(FRAME_COUNT / 4);

    priorityIndices.forEach((frameNum) => {
      const img = new Image();
      img.src = getFramePath(frameNum);
      img.onload = () => {
        if (!isMounted) return;
        imgArray[frameNum - 1] = img;
        loaded++;
        setLoadedCount(loaded);

        if (priorityIndices.indexOf(frameNum) < totalPriority) {
          loadedPriority++;
          if (loadedPriority >= Math.min(20, totalPriority)) {
            setIsReady(true);
          }
        }
      };
      img.onerror = () => {
        if (!isMounted) return;
        loaded++;
        setLoadedCount(loaded);
      };
    });

    setImages(imgArray);

    return () => {
      isMounted = false;
      if (animFrameIdRef.current) {
        cancelAnimationFrame(animFrameIdRef.current);
      }
    };
  }, []);

  // Draw frame to canvas preserving aspect ratio without clipping
  const renderFrame = useCallback(
    (frameIndex: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Find nearest loaded image if current is missing
      let img = images[frameIndex - 1];
      if (!img || !img.complete || img.naturalWidth === 0) {
        for (let offset = 1; offset < 30; offset++) {
          const prev = images[frameIndex - 1 - offset];
          if (prev && prev.complete && prev.naturalWidth > 0) {
            img = prev;
            break;
          }
          const next = images[frameIndex - 1 + offset];
          if (next && next.complete && next.naturalWidth > 0) {
            img = next;
            break;
          }
        }
      }

      if (!img || !img.complete || img.naturalWidth === 0) return;

      const dpr = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;

      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      // Calculate aspect ratio fit (cover style with cinematic positioning)
      const imgRatio = img.naturalWidth / img.naturalHeight;
      const canvasRatio = width / height;

      let drawWidth: number;
      let drawHeight: number;
      let drawX: number;
      let drawY: number;

      if (canvasRatio > imgRatio) {
        drawWidth = width;
        drawHeight = width / imgRatio;
        drawX = 0;
        drawY = (height - drawHeight) / 2;
      } else {
        drawHeight = height;
        drawWidth = height * imgRatio;
        drawX = (width - drawWidth) / 2;
        drawY = 0;
      }

      ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);

      // Subtle atmospheric vignette overlay
      const gradient = ctx.createRadialGradient(
        width / 2,
        height / 2,
        Math.min(width, height) * 0.35,
        width / 2,
        height / 2,
        Math.max(width, height) * 0.8
      );
      gradient.addColorStop(0, 'rgba(17, 17, 17, 0)');
      gradient.addColorStop(1, 'rgba(17, 17, 17, 0.65)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      ctx.restore();
    },
    [images]
  );

  // Subscribe to smooth scroll progress to drive canvas frames
  useEffect(() => {
    const unsubscribe = smoothProgress.on('change', (latest) => {
      const targetFrame = Math.max(1, Math.min(FRAME_COUNT, Math.round(latest * (FRAME_COUNT - 1)) + 1));
      if (targetFrame !== currentFrameRef.current) {
        currentFrameRef.current = targetFrame;
        if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current);
        animFrameIdRef.current = requestAnimationFrame(() => {
          renderFrame(targetFrame);
        });
      }
    });

    // Initial draw
    renderFrame(1);

    const handleResize = () => {
      renderFrame(currentFrameRef.current);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      unsubscribe();
      window.removeEventListener('resize', handleResize);
    };
  }, [smoothProgress, renderFrame]);

  // Transform overlays according to scroll milestones
  const heroTitleOpacity = useTransform(smoothProgress, [0, 0.18, 0.28], [1, 0.9, 0]);
  const heroTitleY = useTransform(smoothProgress, [0, 0.28], [0, -60]);

  const feature1Opacity = useTransform(smoothProgress, [0.22, 0.35, 0.48, 0.55], [0, 1, 1, 0]);
  const feature1Y = useTransform(smoothProgress, [0.22, 0.35, 0.55], [40, 0, -40]);

  const feature2Opacity = useTransform(smoothProgress, [0.52, 0.65, 0.78, 0.85], [0, 1, 1, 0]);
  const feature2Y = useTransform(smoothProgress, [0.52, 0.65, 0.85], [40, 0, -40]);

  const finalHeroOpacity = useTransform(smoothProgress, [0.82, 0.92, 1], [0, 1, 1]);
  const finalHeroY = useTransform(smoothProgress, [0.82, 1], [40, 0]);

  const loadingPercent = Math.min(100, Math.round((loadedCount / FRAME_COUNT) * 100));

  return (
    <div ref={containerRef} className={styles.scrollWrapper} id="hero">
      <div className={styles.stickyCanvasContainer}>
        {/* Canvas Engine */}
        <canvas ref={canvasRef} className={styles.canvas} />

        {/* Cinematic ambient background glow */}
        <div className={styles.ambientGlow} />

        {/* Loading indicator until initial interactive frames are ready */}
        {!isReady && (
          <div className={styles.loaderBackdrop}>
            <div className={styles.loaderSpinner}>
              <div className={styles.pulseOrb} />
            </div>
            <p className={styles.loaderText}>Extracting Pure Himalayan Essence</p>
            <div className={styles.progressBarWrapper}>
              <div className={styles.progressBar} style={{ width: `${loadingPercent}%` }} />
            </div>
            <span className={styles.loaderPercent}>{loadingPercent}%</span>
          </div>
        )}

        {/* Top Badges / Scroll Guide */}
        <div className={styles.topHud}>
          <div className={styles.liveBadge}>
            <span className={styles.dot} />
            <span>REAL RESERVE EDITION • 240 FPS SEQUENCE</span>
          </div>
          <div className={styles.originTag}>
            <span>ALTITUDE: 2,200M | HIMACHAL PRADESH</span>
          </div>
        </div>

        {/* STAGE 1: Main Hero Intro (Scroll: 0% - 25%) */}
        <motion.div
          className={styles.stageOverlay}
          style={{ opacity: heroTitleOpacity, y: heroTitleY }}
        >
          <div className={styles.heroContent}>
            <div className="section-eyebrow" style={{ justifyContent: 'center' }}>
              100% REAL FRUIT GOODNESS
            </div>
            <h1 className={styles.heroHeadline}>
              Real apples. <br />
              <span className={styles.gradientText}>Real purity.</span>
            </h1>
            <p className={styles.heroSub}>
              Made from hand-selected, sun-ripened orchard apples to deliver the crisp, refreshing
              taste of pure fruit in every sip. Zero added preservatives.
            </p>
            <div className={styles.ctaGroup}>
              <button onClick={onShopClick} className="btn-primary" id="hero-shop-btn">
                <span>Shop the Collection</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
              <button onClick={onExploreClick} className="btn-secondary" id="hero-discover-btn">
                <span>Discover the Craft</span>
              </button>
            </div>
          </div>

          <div className={styles.scrollIndicator}>
            <div className={styles.mouseIcon}>
              <div className={styles.wheel} />
            </div>
            <span className={styles.scrollText}>SCROLL TO UNPACK THE SENSORY REVEAL</span>
          </div>
        </motion.div>

        {/* STAGE 2: Splash & Freshness Macro (Scroll: 30% - 55%) */}
        <motion.div
          className={`${styles.stageOverlay} ${styles.stageLeft}`}
          style={{ opacity: feature1Opacity, y: feature1Y, pointerEvents: 'none' }}
        >
          <div className={styles.featureCard}>
            <span className={styles.cardNumber}>01 / COLD EXTRACTION</span>
            <h2 className={styles.cardTitle}>Dynamic Liquid Swirl</h2>
            <p className={styles.cardText}>
              Cold-pressed at 4°C within hours of plucking to lock in active fruit enzymes, natural
              antioxidants, and that unmistakable orchard-fresh bite.
            </p>
            <div className={styles.cardMetrics}>
              <div className={styles.metricItem}>
                <span className={styles.metricVal}>98%</span>
                <span className={styles.metricLbl}>Pure Apple Juice</span>
              </div>
              <div className={styles.metricItem}>
                <span className={styles.metricVal}>0g</span>
                <span className={styles.metricLbl}>Added Preservatives</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* STAGE 3: Whole Fruit Collision (Scroll: 60% - 85%) */}
        <motion.div
          className={`${styles.stageOverlay} ${styles.stageRight}`}
          style={{ opacity: feature2Opacity, y: feature2Y, pointerEvents: 'none' }}
        >
          <div className={styles.featureCard}>
            <span className={styles.cardNumber}>02 / WHOLE ORCHARD HARVEST</span>
            <h2 className={styles.cardTitle}>Rich Crimson & Granny Smith</h2>
            <p className={styles.cardText}>
              A precise harmonic blend of crisp ruby mountain apples and tart green apples creating
              unrivaled aromatic depth and natural sweetness.
            </p>
            <div className={styles.flavorTags}>
              <span className={styles.flavorPill}>Crisp Honey Astringency</span>
              <span className={styles.flavorPill}>Vibrant Citrus Zing</span>
              <span className={styles.flavorPill}>Silky Velvet Finish</span>
            </div>
          </div>
        </motion.div>

        {/* STAGE 4: Final Flagship Reveal (Scroll: 88% - 100%) */}
        <motion.div
          className={`${styles.stageOverlay} ${styles.stageBottom}`}
          style={{ opacity: finalHeroOpacity, y: finalHeroY }}
        >
          <div className={styles.finalBox}>
            <div className={styles.flagshipHeader}>
              <span className={styles.goldBadge}>FLAGSHIP SELECTION</span>
              <h3 className={styles.finalTitle}>Real Reserve Himalayan Apple</h3>
              <p className={styles.finalSub}>
                Crafted for connoisseurs of authentic orchard heritage.
              </p>
            </div>
            <div className={styles.finalActions}>
              <button onClick={onShopClick} className="btn-primary">
                <span>Configure Your Pack</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Timeline HUD right side */}
        <div className={styles.timelineHud}>
          <div className={styles.timelineTrack}>
            <motion.div
              className={styles.timelineBar}
              style={{ scaleY: smoothProgress }}
            />
          </div>
          <span className={styles.frameCounter}>
            FRAME {String(currentFrameRef.current).padStart(3, '0')} / {FRAME_COUNT}
          </span>
        </div>
      </div>
    </div>
  );
}
