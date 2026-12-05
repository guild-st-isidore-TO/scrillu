type FillRule = 'nonzero' | 'evenodd';
type GridType = 'loose' | 'tight';

export const scrilluLayerOptions = {
  '0-text': {
    className: '0-text',
    stroke: '#000000',
    fill: '#000000',
  },
  '1-illum-background': {
    className: '1-illum-background',
    stroke: '#aa0000',
    fill: '#ff0000',
  },
  '2-illum-pattern': {
    className: '2-illum-pattern',
    stroke: '#00ff00',
  },
  '3-illum-letter': {
    className: '3-illum-letter',
    stroke: '#0000ff',
    fill: '#0000aa',
  },
}

export interface AppState {
  fontList: any;
  customFont?: any;
  fontFamily: string;
  fontVariant: string;
  text: string;
  size: number;
  lineHeight: number;
  union: boolean;
  kerning: boolean;
  filled: boolean;
  bezierAccuracy: string;
  dxfUnits: string;
  stroke0: string;
  fill0: string;
  stroke1: string;
  fill1: string;
  stroke2: string;
  stroke3: string;
  fill3: string;
  strokeWidth: string;
  fillRule: FillRule;
  svgOutput: string;
  dxfOutput: string;
  errorMessage: string;
  particleType: string;
  particleRadius: number;
  gridType: string;
  gridUnitSize: number;
  tracking: number;
}

export const defaultState: AppState = {
  fontList: null,
  customFont: undefined,
  fontFamily: 'ABeeZee',
  fontVariant: 'regular',
  text: 'The quick brown\nfox jumps',
  size: 100,
  lineHeight: 1.2,
  union: false,
  kerning: true,
  filled: false,
  bezierAccuracy: '',
  dxfUnits: '',
  stroke0: scrilluLayerOptions["0-text"].stroke,
  fill0: scrilluLayerOptions["0-text"].fill,
  stroke1: scrilluLayerOptions["1-illum-background"].stroke,
  fill1: scrilluLayerOptions["1-illum-background"].fill,
  stroke2: scrilluLayerOptions["2-illum-pattern"].stroke,
  stroke3: scrilluLayerOptions["3-illum-letter"].stroke,
  fill3: scrilluLayerOptions["3-illum-letter"].fill,
  strokeWidth: '0.25mm',
  fillRule: 'evenodd' as FillRule,
  svgOutput: '',
  dxfOutput: '',
  errorMessage: '',
  particleType: 'cross',
  particleRadius: 4,
  gridType: 'loose' as GridType,
  gridUnitSize: 20,
  tracking: 0,
};
