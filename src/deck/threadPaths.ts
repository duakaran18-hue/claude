import type { ThreadPath } from './Thread';

/**
 * Unique thread path per slide. Coordinates are authored in a 1440×900
 * viewBox and scale responsively. The narrative arc:
 *  S1  raw yarn entering from the left
 *  S2  tangled / knotted (the broken supply chain)
 *  S3  a connecting arc that stitches 4 cluster bubbles
 *  S4  thread splits into 3 parallel strands
 *  S5  woven neural pathways across an AI "brain"
 *  S6  a flowing current through 4 stages (left → right)
 *  S7  a 3-step climbing path (phygital timeline)
 *  S8  a vertical stitch that sews together 4 horizontal layers
 *  S9  a clothesline spanning 3 cards
 *  S10 a gentle upward curve behind the hero number
 *  S11 a tightening spiral down a funnel
 *  S12 three threads braiding into one
 *  S13 a taut timeline with knots
 *  S14 a flowing pipe through 4 arrow-steps
 *  S15 a spool — thread winding around a bobbin
 *  S16 a woven mesh/grid — fabric forming
 *  S17 many threads converging into a tight weave
 *  S18 letterforms built of thread
 */

export const threadPaths: ThreadPath[] = [
  // S1 — loose yarn entering from the left, curving across, looping softly
  {
    d: 'M -20 520 C 160 520, 260 360, 420 420 S 720 640, 880 520 S 1180 320, 1460 380',
    opacity: 0.95,
  },
  // S2 — knotted / tangled at the bottom, broken supply chain
  {
    d:
      'M -20 760 C 100 760, 140 700, 220 720 C 320 750, 300 640, 380 660 ' +
      'C 500 690, 440 800, 560 780 C 680 760, 700 660, 820 680 ' +
      'C 940 700, 880 820, 1020 800 C 1160 780, 1220 720, 1460 760',
    dash: '4 14',
    opacity: 0.9,
  },
  // S3 — arc that weaves through 4 cluster bubbles (positioned at the infographic)
  {
    d: 'M -20 540 C 160 380, 320 360, 460 470 C 600 580, 760 300, 900 440 C 1040 580, 1200 360, 1460 480',
  },
  // S4 — thread enters as one, splits into 3 parallel strands to the right
  {
    d:
      'M -20 450 C 200 450, 340 440, 480 440 ' +
      'M 480 440 C 620 420, 760 340, 900 340 S 1200 340, 1460 340 ' +
      'M 480 440 C 620 440, 760 460, 900 460 S 1200 460, 1460 460 ' +
      'M 480 440 C 620 460, 760 560, 900 560 S 1200 560, 1460 560',
    opacity: 0.95,
  },
  // S5 — neural pathways (soft, branching)
  {
    d:
      'M -20 450 C 180 450, 260 340, 420 380 S 640 520, 720 440 S 940 300, 1080 400 S 1300 540, 1460 460 ' +
      'M 720 440 C 760 360, 820 340, 900 320 ' +
      'M 720 440 C 760 520, 820 540, 900 560 ',
    opacity: 0.85,
  },
  // S6 — single flowing current connecting 4 stages
  {
    d: 'M -20 620 C 200 600, 300 560, 440 580 S 700 660, 840 600 S 1140 560, 1460 620',
  },
  // S7 — climbing 3-phase path
  {
    d:
      'M -20 720 C 160 720, 260 700, 360 680 ' +
      'C 480 660, 540 560, 640 540 ' +
      'C 760 520, 840 420, 960 400 ' +
      'C 1100 380, 1260 360, 1460 340',
  },
  // S8 — vertical stitch weaving up through 4 layers (looks like a needle stitch)
  {
    d:
      'M 120 860 C 200 780, 80 700, 160 640 C 240 580, 120 500, 200 440 ' +
      'C 280 380, 160 300, 240 240 C 320 180, 200 100, 280 40 ' +
      'M 240 240 L 1320 240 M 200 440 L 1320 440 M 160 640 L 1320 640 M 280 40 L 1320 40',
    opacity: 0.9,
  },
  // S9 — clothesline gently slung across the top
  {
    d: 'M -20 240 C 240 300, 480 340, 720 330 S 1200 300, 1460 240',
    opacity: 0.95,
  },
  // S10 — upward sweep behind the hero number, like a growth curve
  {
    d: 'M -20 760 C 240 740, 420 700, 600 560 C 760 440, 920 300, 1120 240 C 1260 200, 1360 200, 1460 220',
  },
  // S11 — spiral tightening into a funnel
  {
    d:
      'M 240 160 C 480 160, 960 160, 1200 160 ' +
      'C 1120 260, 1060 320, 1000 360 L 440 360 ' +
      'C 380 420, 340 480, 300 540 L 1140 540 ' +
      'C 1080 620, 1020 700, 960 760 L 480 760',
    opacity: 0.9,
  },
  // S12 — three strands braiding into one
  {
    d:
      'M -20 340 C 180 340, 280 420, 400 420 C 520 420, 620 340, 720 420 ' +
      'M -20 460 C 180 460, 280 380, 400 420 C 520 460, 620 540, 720 420 ' +
      'M -20 580 C 180 580, 280 500, 400 500 C 520 500, 620 580, 720 420 ' +
      'M 720 420 C 900 420, 1100 440, 1460 440',
  },
  // S13 — taut timeline with small loops at each milestone
  {
    d:
      'M -20 520 L 220 520 ' +
      'M 220 520 c 10 -20, 40 -30, 40 0 c 0 30, -30 20, -40 0 ' +
      'M 260 520 L 540 520 ' +
      'M 540 520 c 10 -20, 40 -30, 40 0 c 0 30, -30 20, -40 0 ' +
      'M 580 520 L 880 520 ' +
      'M 880 520 c 10 -20, 40 -30, 40 0 c 0 30, -30 20, -40 0 ' +
      'M 920 520 L 1220 520 ' +
      'M 1220 520 c 10 -20, 40 -30, 40 0 c 0 30, -30 20, -40 0 ' +
      'M 1260 520 L 1460 520',
  },
  // S14 — pipe through 4 arrow steps
  {
    d: 'M -20 520 L 300 520 L 320 500 L 580 500 L 600 520 L 860 520 L 880 500 L 1140 500 L 1160 520 L 1460 520',
    opacity: 0.95,
  },
  // S15 — winding around a bobbin (spool shape on the left)
  {
    d:
      'M 360 220 C 260 220, 260 280, 360 280 C 460 280, 460 340, 360 340 ' +
      'C 260 340, 260 400, 360 400 C 460 400, 460 460, 360 460 ' +
      'C 260 460, 260 520, 360 520 C 460 520, 460 580, 360 580 ' +
      'C 260 580, 260 640, 360 640 L 1460 640',
    opacity: 0.95,
  },
  // S16 — woven mesh/grid pattern
  {
    d:
      'M 120 300 L 1320 300 M 120 380 L 1320 380 M 120 460 L 1320 460 M 120 540 L 1320 540 M 120 620 L 1320 620 ' +
      'M 300 220 L 300 700 M 480 220 L 480 700 M 660 220 L 660 700 M 840 220 L 840 700 M 1020 220 L 1020 700 M 1200 220 L 1200 700',
    opacity: 0.55,
  },
  // S17 — many strands converging and starting to weave (fabric forming)
  {
    d:
      'M -20 200 C 300 260, 520 360, 720 440 ' +
      'M -20 340 C 280 380, 520 420, 720 440 ' +
      'M -20 480 C 280 470, 520 460, 720 440 ' +
      'M -20 620 C 280 560, 520 480, 720 440 ' +
      'M 720 440 C 920 440, 1120 420, 1460 420 ' +
      'M 720 440 C 920 440, 1120 460, 1460 460 ' +
      'M 720 440 C 920 460, 1120 500, 1460 520 ' +
      'M 720 440 C 920 420, 1120 380, 1460 360',
    opacity: 0.9,
  },
  // S18 — a cradling arc (actual wordmark is rendered separately in the slide)
  {
    d: 'M -20 200 C 240 160, 520 140, 720 160 S 1200 180, 1460 160 M -20 740 C 240 780, 520 800, 720 780 S 1200 760, 1460 780',
    opacity: 0.8,
  },
];
