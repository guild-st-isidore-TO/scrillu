export type FillRule = 'nonzero' | 'evenodd';
export type GridType = 'none' | 'loose' | 'tight';

export const scrilluLayerOptions = {
  '0': {
    label: 'Text',
    className: '0-text',
    stroke: '#000000',
    fill: '#000000',
    strokeWidth: '0.25mm',
  },
  '1': {
    label: 'Illum. B/G',
    className: '1-illum-background',
    stroke: '#aa0000',
    fill: '#ff0000',
    strokeWidth: '0.25mm',
  },
  '2': {
    label: 'Illum. Pattern',
    className: '2-illum-pattern',
    stroke: '#00ff00',
    fill: '#00ff00',
    strokeWidth: '0.25mm',
  },
  '3': {
    label: 'Illum. Letter',
    className: '3-illum-letter',
    stroke: '#0000ff',
    fill: '#0000aa',
    strokeWidth: '0.25mm',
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
  bezierAccuracy: string;
  dxfUnits: string;
  stroke0: string;
  filled0: boolean;
  fill0: string;
  strokeWidth0: string;
  stroke1: string;
  filled1: boolean;
  fill1: string;
  strokeWidth1: string;
  stroke2: string;
  filled2: boolean;
  fill2: string;
  strokeWidth2: string;
  stroke3: string;
  filled3: boolean;
  fill3: string;
  strokeWidth3: string;
  fillRule: FillRule;
  svgOutput: string;
  dxfOutput: string;
  errorMessage: string;
  capitalMarginFactor: number;
  capitalPaddingFactor: number;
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
  bezierAccuracy: '',
  dxfUnits: '',
  stroke0: scrilluLayerOptions["0"].stroke,
  filled0: false,
  fill0: scrilluLayerOptions["0"].fill,
  strokeWidth0: scrilluLayerOptions["0"].strokeWidth,
  stroke1: scrilluLayerOptions["1"].stroke,
  filled1: false,
  fill1: scrilluLayerOptions["1"].fill,
  strokeWidth1: scrilluLayerOptions["1"].strokeWidth,
  stroke2: scrilluLayerOptions["2"].stroke,
  filled2: false,
  fill2: scrilluLayerOptions["2"].fill,
  strokeWidth2: scrilluLayerOptions["2"].strokeWidth,
  stroke3: scrilluLayerOptions["3"].stroke,
  filled3: false,
  fill3: scrilluLayerOptions["3"].fill,
  strokeWidth3: scrilluLayerOptions["3"].strokeWidth,
  fillRule: 'evenodd' as FillRule,
  svgOutput: '',
  dxfOutput: '',
  errorMessage: '',
  capitalMarginFactor: 0.125,
  capitalPaddingFactor: 0.2,
  particleType: 'cross',
  particleRadius: 4,
  gridType: 'loose' as GridType,
  gridUnitSize: 20,
  tracking: 0,
};
