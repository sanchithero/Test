'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import styles from './StoryCraft.module.css';

const CRAFT_STEPS = [
  {
    step: '01',
    code: 'ORCHARD HARVEST',
    title: 'High-Altitude Hand-Harvest',
    tagline: 'Sun-ripened at 2,000+ metres in pristine mountain soil',
    description:
      'We partner with multi-generational orchardists across Himachal Pradesh and Kashmir. Apples are hand-plucked only at peak Brix sweetness to ensure optimal natural sugar and aromatic intensity.',
    specs: [
      { label: 'Altitude', val: '2,200m' },
      { label: 'Harvest Cycle', val: 'Hand-picked' },
      { label: 'Selection Rate', val: 'Top 12%' },
    ],
    highlight: 'Zero bruised fruit policy with optical grading',
  },
  {
    step: '02',
    code: 'CLEANSE & SORT',
    title: 'Spring Water Cleanse & Optical Sorting',
    tagline: 'Purified mineral wash with ultrasonic surface aeration',
    description:
      'Whole fruit undergoes a triple-stage rinse with mountain-sourced micro-filtered water. Laser sorters inspect each apple for skin integrity, sugar density, and seed health before cold crushing.',
    specs: [
      { label: 'Water Purity', val: '0.01μm Filtered' },
      { label: 'Temperature', val: '6°C Wash' },
      { label: 'Surface Residue', val: '0.00% Zero PPM' },
    ],
    highlight: 'Chemical-free ultrasonic sanitization',
  },
  {
    step: '03',
    code: 'GENTLE COLD PRESS',
    title: 'Hydraulic Micro-Cold Press',
    tagline: 'Minimal oxidation extraction preserving natural fruit enzymes',
    description:
      'Unlike high-speed centrifugal grinders that generate heat and destroy fragile enzymes, our pneumatic gentle-press slowly expresses the whole nectar under inert nitrogen blanket to eliminate oxygen contact.',
    specs: [
      { label: 'Process Temp', val: '< 4°C Constant' },
      { label: 'Atmosphere', val: '100% N₂ Blanketed' },
      { label: 'Enzyme Retention', val: '99.4%' },
    ],
    highlight: 'Zero thermal degradation during pressing',
  },
  {
    step: '04',
    code: 'NUTRIENT LOCK',
    title: 'Aseptic Flash Preservation',
    tagline: 'Sub-second thermal micro-pulse preserving crisp aroma volatile esters',
    description:
      'A proprietary micro-second flash stabilization preserves active bio-flavonoids and delicate vitamin C without boiling or scorching. The juice retains its pure straw-gold color and lively, crisp bouquet.',
    specs: [
      { label: 'Vitamin C Retention', val: '98.8%' },
      { label: 'Aroma Volatiles', val: '100% Locked' },
      { label: 'Preservatives', val: '0% Added' },
    ],
    highlight: 'Retains vibrant fresh-cut apple bouquet',
  },
  {
    step: '05',
    code: 'REAL PACK',
    title: '6-Layer Protective Tetra Shield',
    tagline: 'Light-blocking, oxygen-impermeable sustainable aseptic packaging',
    description:
      'Juice is hermetically sealed into 6-layer eco-friendly cartons that lock out UV light and ambient air. Each carton delivers that exact freshly-poured orchard experience on your table, months after harvest.',
    specs: [
      { label: 'Light Barrier', val: '100% UV-Proof' },
      { label: 'FSC Certified', val: '100% Forest Safe' },
      { label: 'Shelf Freshness', val: 'Flawless Taste' },
    ],
    highlight: 'Recyclable carton with plant-based bio-cap',
  },
];

export default function StoryCraft() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className={styles.craftSection} id="process">
      <div className="container">
        {/* Section Header */}
        <div className={styles.sectionHeader}>
          <span className="section-eyebrow">From Orchard to Pack</span>
          <h2 className="section-title">
            The Craft of Pure Juice. <br />
            <span className={styles.highlightText}>Zero Shortcuts.</span>
          </h2>
          <p className="section-subtitle">
            Every step in our cold-chain process is engineered to honor the fruit. Minimal
            oxidation, precise micro-filtration, and temperature controls lock in natural vitamins,
            enzymes, and crisp mountain aroma.
          </p>
        </div>

        {/* Process Flow Diagram (Formula Bar) */}
        <div className={styles.flowBarContainer}>
          <div className={styles.flowBar}>
            {CRAFT_STEPS.map((s, idx) => (
              <button
                key={s.step}
                className={`${styles.flowNode} ${idx === activeStep ? styles.flowNodeActive : ''}`}
                onClick={() => setActiveStep(idx)}
                aria-label={`View step ${s.step}: ${s.code}`}
              >
                <div className={styles.nodeBadge}>
                  <span className={styles.nodeNum}>{s.step}</span>
                </div>
                <div className={styles.nodeInfo}>
                  <span className={styles.nodeCode}>{s.code}</span>
                  <span className={styles.nodeTitle}>{s.title}</span>
                </div>
                {idx < CRAFT_STEPS.length - 1 && (
                  <div className={styles.nodeArrow}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M5 12h14M13 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Active Step Showcase Card */}
        <motion.div
          key={activeStep}
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className={styles.stageShowcase}
        >
          <div className={styles.stageLeftCol}>
            <div className={styles.stageHeaderRow}>
              <span className={styles.stepIndicator}>PHASE {CRAFT_STEPS[activeStep].step} OF 05</span>
              <span className={styles.highlightPill}>
                ★ {CRAFT_STEPS[activeStep].highlight}
              </span>
            </div>
            <h3 className={styles.stageTitle}>{CRAFT_STEPS[activeStep].title}</h3>
            <p className={styles.stageTagline}>{CRAFT_STEPS[activeStep].tagline}</p>
            <p className={styles.stageDesc}>{CRAFT_STEPS[activeStep].description}</p>

            <div className={styles.navigationRow}>
              <button
                className={styles.navBtn}
                disabled={activeStep === 0}
                onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
              >
                ← Previous Stage
              </button>
              <span className={styles.pageCount}>{activeStep + 1} / 5</span>
              <button
                className={styles.navBtn}
                disabled={activeStep === CRAFT_STEPS.length - 1}
                onClick={() => setActiveStep((prev) => Math.min(CRAFT_STEPS.length - 1, prev + 1))}
              >
                Next Stage →
              </button>
            </div>
          </div>

          <div className={styles.stageRightCol}>
            <h4 className={styles.specsTitle}>LAB & PROCESS METRICS</h4>
            <div className={styles.specGrid}>
              {CRAFT_STEPS[activeStep].specs.map((item) => (
                <div key={item.label} className={styles.specCard}>
                  <span className={styles.specVal}>{item.val}</span>
                  <span className={styles.specLbl}>{item.label}</span>
                </div>
              ))}
            </div>

            <div className={styles.guaranteeBox}>
              <div className={styles.guaranteeIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#C8860A" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
              </div>
              <div className={styles.guaranteeText}>
                <strong>Real Fruit Integrity Standard:</strong> No artificial colorants, no added water fillers, no high-fructose corn syrup.
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
