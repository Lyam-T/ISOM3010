// HKUST campus approximate coordinates
export const HKUST_CENTER = [22.3360, 114.2628];

// Named locations on campus (fine-tuned for HKUST hill layout)
export const LOCATIONS = {
  home:        { pos: [22.3318, 114.2648], label: 'Home' },
  busStop:     { pos: [22.3330, 114.2641], label: 'Bus Terminal' },
  entrance:    { pos: [22.3342, 114.2634], label: 'HKUST Entrance' },
  concourse:   { pos: [22.3356, 114.2626], label: 'Concourse' },
  academic:    { pos: [22.3368, 114.2618], label: 'Academic Bldg' },
  campusExit:  { pos: [22.3368, 114.2618], label: 'Campus Exit (Bus Terminus)' },
  choiHung:    { pos: [22.3354, 114.2090], label: 'Choi Hung MTR' },
  unknownArea: { pos: [22.3440, 114.2100], label: 'Unknown Area' },
};

// ─────────────────────────────────────────────────────────────────────────────
// TIME_SLOTS  — each slot = one "frame" in the history playback.
//
// historicalTrail  : ordered coords from Home → currentPos  (the PAST path)
// breadcrumbs      : named waypoints already visited (shown as faded dots)
// predictions      : 3 diverging possible-next-routes from currentPos
// ─────────────────────────────────────────────────────────────────────────────
export const TIME_SLOTS = [
  // ── 09:00 — just left home, waiting at bus terminal ──────────────────────
  {
    time: '09:00',
    sliderIndex: 0,
    heading: 'Left Home',
    currentPos:   [22.3330, 114.2641],
    currentLabel: 'Bus Terminal',
    anomaly: false,
    historicalTrail: [
      [22.3318, 114.2648],
      [22.3324, 114.2645],
      [22.3330, 114.2641],
    ],
    breadcrumbs: [
      { pos: [22.3318, 114.2648], label: 'Home', time: '08:52' },
    ],
    predictions: [
      {
        path: [
          [22.3330, 114.2641],
          [22.3336, 114.2637],
          [22.3342, 114.2634],
          [22.3356, 114.2626],
          [22.3368, 114.2618],
        ],
        dest:       [22.3368, 114.2618],
        label:      'Academic Bldg',
        confidence: 74,
        color:      '#3B82F6',
        weight:     3.5,
        dashArray:  null,
      },
      {
        path: [
          [22.3330, 114.2641],
          [22.3336, 114.2637],
          [22.3342, 114.2634],
          [22.3356, 114.2626],
          [22.3370, 114.2634],
          [22.3378, 114.2638],
        ],
        dest:       [22.3378, 114.2638],
        label:      'Library',
        confidence: 18,
        color:      '#F59E0B',
        weight:     2,
        dashArray:  '9 6',
      },
      {
        path: [
          [22.3330, 114.2641],
          [22.3335, 114.2640],
          [22.3330, 114.2641],
        ],
        dest:       [22.3330, 114.2641],
        label:      'Bus Stop (wait)',
        confidence: 8,
        color:      '#94A3B8',
        weight:     1.5,
        dashArray:  '5 7',
      },
    ],
  },

  // ── 10:00 — arrived at HKUST, privacy zone kicks in ──────────────────────
  {
    time: '10:00',
    sliderIndex: 1,
    heading: 'Arrived at HKUST',
    currentPos:   [22.3356, 114.2626],
    currentLabel: 'HKUST Concourse',
    anomaly: false,
    historicalTrail: [
      [22.3318, 114.2648],
      [22.3324, 114.2645],
      [22.3330, 114.2641],
      [22.3336, 114.2637],
      [22.3342, 114.2634],
      [22.3349, 114.2630],
      [22.3356, 114.2626],
    ],
    breadcrumbs: [
      { pos: [22.3318, 114.2648], label: 'Home',          time: '08:52' },
      { pos: [22.3330, 114.2641], label: 'Bus Terminal',   time: '09:00' },
      { pos: [22.3342, 114.2634], label: 'HKUST Entrance', time: '09:48' },
    ],
    predictions: [
      {
        path: [
          [22.3356, 114.2626],
          [22.3362, 114.2622],
          [22.3368, 114.2618],
        ],
        dest:       [22.3368, 114.2618],
        label:      'Academic Bldg',
        confidence: 68,
        color:      '#3B82F6',
        weight:     3.5,
        dashArray:  null,
      },
      {
        path: [
          [22.3356, 114.2626],
          [22.3364, 114.2630],
          [22.3370, 114.2634],
          [22.3378, 114.2638],
        ],
        dest:       [22.3378, 114.2638],
        label:      'Library',
        confidence: 22,
        color:      '#F59E0B',
        weight:     2,
        dashArray:  '9 6',
      },
      {
        path: [
          [22.3356, 114.2626],
          [22.3352, 114.2618],
          [22.3346, 114.2608],
        ],
        dest:       [22.3346, 114.2608],
        label:      'Lower Campus',
        confidence: 10,
        color:      '#94A3B8',
        weight:     1.5,
        dashArray:  '5 7',
      },
    ],
  },

  // ── 18:15 — left campus, GPS logging resumes ──────────────────────────────
  {
    time: '18:15',
    sliderIndex: 2,
    heading: 'Left Campus',
    currentPos:   [22.3368, 114.2618],
    currentLabel: 'HKUST Exit',
    anomaly: false,
    // No historical trail — GPS was off during campus stay
    historicalTrail: [
      [22.3368, 114.2618],
    ],
    breadcrumbs: [
      { pos: [22.3368, 114.2618], label: 'HKUST Campus', time: '18:15' },
    ],
    predictions: [
      {
        path: [
          [22.3368, 114.2618],
          [22.3362, 114.2490],
          [22.3358, 114.2350],
          [22.3356, 114.2200],
          [22.3354, 114.2090],
        ],
        dest:       [22.3354, 114.2090],
        label:      'Choi Hung MTR',
        confidence: 81,
        color:      '#3B82F6',
        weight:     3.5,
        dashArray:  null,
      },
      {
        path: [
          [22.3368, 114.2618],
          [22.3358, 114.2530],
          [22.3350, 114.2400],
        ],
        dest:       [22.3350, 114.2400],
        label:      'Tseung Kwan O',
        confidence: 13,
        color:      '#F59E0B',
        weight:     2,
        dashArray:  '9 6',
      },
      {
        path: [
          [22.3368, 114.2618],
          [22.3360, 114.2600],
          [22.3342, 114.2634],
        ],
        dest:       [22.3342, 114.2634],
        label:      'Back to Entrance',
        confidence: 6,
        color:      '#94A3B8',
        weight:     1.5,
        dashArray:  '5 7',
      },
    ],
  },

  // ── 18:30 — at Choi Hung MTR ─────────────────────────────────────────────
  {
    time: '18:30',
    sliderIndex: 3,
    heading: 'At Choi Hung MTR',
    currentPos:   [22.3354, 114.2090],
    currentLabel: 'Choi Hung MTR',
    anomaly: false,
    historicalTrail: [
      [22.3368, 114.2618],
      [22.3364, 114.2520],
      [22.3360, 114.2390],
      [22.3357, 114.2260],
      [22.3355, 114.2170],
      [22.3354, 114.2090],
    ],
    breadcrumbs: [
      { pos: [22.3368, 114.2618], label: 'HKUST Exit',   time: '18:15' },
      { pos: [22.3354, 114.2090], label: 'Choi Hung MTR', time: '18:30' },
    ],
    predictions: [
      {
        path: [
          [22.3354, 114.2090],
          [22.3342, 114.2072],
          [22.3328, 114.2054],
          [22.3314, 114.2038],
        ],
        dest:       [22.3314, 114.2038],
        label:      'Head Home',
        confidence: 70,
        color:      '#3B82F6',
        weight:     3.5,
        dashArray:  null,
      },
      {
        path: [
          [22.3354, 114.2090],
          [22.3362, 114.2080],
          [22.3375, 114.2068],
        ],
        dest:       [22.3375, 114.2068],
        label:      'Diamond Hill',
        confidence: 22,
        color:      '#F59E0B',
        weight:     2,
        dashArray:  '9 6',
      },
      {
        path: [
          [22.3354, 114.2090],
          [22.3346, 114.2102],
          [22.3338, 114.2115],
        ],
        dest:       [22.3338, 114.2115],
        label:      'Wong Tai Sin',
        confidence: 8,
        color:      '#94A3B8',
        weight:     1.5,
        dashArray:  '5 7',
      },
    ],
  },

  // ── 18:45 — ANOMALY: deviated from Choi Hung, going wrong direction ──────
  {
    time: '18:45',
    sliderIndex: 4,
    heading: '⚠ Anomaly Detected',
    currentPos:   [22.3440, 114.2100],
    currentLabel: '⚠ Unknown Location',
    anomaly: true,
    historicalTrail: [
      [22.3368, 114.2618],
      [22.3364, 114.2520],
      [22.3360, 114.2390],
      [22.3357, 114.2260],
      [22.3355, 114.2170],
      [22.3354, 114.2090], // Choi Hung — should have taken MTR home
      // instead, went NE — deviation starts here
      [22.3372, 114.2094],
      [22.3396, 114.2098],
      [22.3418, 114.2099],
      [22.3440, 114.2100],
    ],
    expectedTrail: [
      [22.3354, 114.2090],
      [22.3342, 114.2072],
      [22.3328, 114.2054],
      [22.3314, 114.2038],
    ],
    breadcrumbs: [
      { pos: [22.3368, 114.2618], label: 'HKUST Exit',   time: '18:15' },
      { pos: [22.3354, 114.2090], label: 'Choi Hung MTR', time: '18:30' },
    ],
    deviationPoint: [22.3354, 114.2090],
    predictions: [
      {
        path: [
          [22.3440, 114.2100],
          [22.3430, 114.2085],
          [22.3415, 114.2072],
          [22.3400, 114.2058],
          [22.3385, 114.2046],
          [22.3370, 114.2040],
        ],
        dest:       [22.3370, 114.2040],
        label:      'Return to MTR',
        confidence: 58,
        color:      '#3B82F6',
        weight:     3.5,
        dashArray:  null,
      },
      {
        path: [
          [22.3440, 114.2100],
          [22.3454, 114.2090],
          [22.3468, 114.2078],
        ],
        dest:       [22.3468, 114.2078],
        label:      'Unknown Route ⚠',
        confidence: 28,
        color:      '#EF4444',
        weight:     2.5,
        dashArray:  '6 5',
      },
      {
        path: [
          [22.3440, 114.2100],
          [22.3450, 114.2115],
          [22.3460, 114.2130],
        ],
        dest:       [22.3460, 114.2130],
        label:      'Deeper Unknown ⚠',
        confidence: 14,
        color:      '#F97316',
        weight:     2,
        dashArray:  '5 4',
      },
    ],
  },
];

// ── helpers ────────────────────────────────────────────────────────────────
/** Map 0-99 slider to slot index (0-4) */
export function getSlotIndex(v) {
  if (v >= 80) return 4;
  if (v >= 60) return 3;
  if (v >= 40) return 2;
  if (v >= 20) return 1;
  return 0;
}

export function getSlotByValue(v) {
  return TIME_SLOTS[getSlotIndex(v)];
}
