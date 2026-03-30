// Arcium Official Brand Colors + Umbra App Colors
export const COLORS = {
  // Arcium brand
  bg: '#080810',
  bgCard: '#0d1117',
  bgCardLight: '#151b25',
  arciumPurple: '#6D45FF',
  arciumPink: '#F1A1FF',
  arciumBlack: '#000000',
  arciumMist: '#F1F1F1',
  arciumGray: '#B7B7B7',

  // Umbra app colors (from real app)
  umbraBlue: '#216FE9',
  umbraCyan: '#4CCBF6',
  umbraGradient: 'linear-gradient(180deg, #216FE9 0%, #4CCBF6 100%)',

  // UI colors
  text: '#FFFFFF',
  textMuted: '#8B95A5',
  textDim: '#4A5568',
  green: '#00D68F',
  red: '#FF4D6A',
  solPurple: '#9945FF',
  usdcBlue: '#2775CA',
};

// Arcium official font: Aeonik Pro (neo-grotesque)
// Fallback to Inter which is very similar
export const FONT = {
  primary: "'Inter', 'Aeonik Pro', system-ui, -apple-system, sans-serif",
  mono: "'SF Mono', 'Fira Code', monospace",
  weightBold: 700,
  weightSemibold: 600,
  weightMedium: 500,
  weightRegular: 400,
};

export const VIDEO = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 5400, // 3 minutes at 30fps
};
