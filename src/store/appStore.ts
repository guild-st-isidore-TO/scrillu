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
    label: 'Illum. Pattern A',
    className: '2-illum-pattern-a',
    stroke: '#00ff00',
    fill: '#00ff00',
    strokeWidth: '0.25mm',
  },
  '3': {
    label: 'Illum. Pattern B',
    className: '3-illum-pattern-b',
    stroke: '#ec5800',
    fill: '#ec5800',
    strokeWidth: '0.25mm',
  },
  '4': {
    label: 'Illum. Border',
    className: '4-illum-border',
    stroke: '#b200b2',
    fill: '#ff00ff',
    strokeWidth: '0.25mm',
  },
  '5': {
    label: 'Letter Outline',
    className: '5-illum-letter-outline',
    stroke: '#00b2b2',
    fill: '#00ffff',
    strokeWidth: '0.25mm',
  },
  '6': {
    label: 'Illum. Letter',
    className: '6-illum-letter',
    stroke: '#0000aa',
    fill: '#0000ff',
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
  stroke4: string;
  filled4: boolean;
  fill4: string;
  strokeWidth4: string;
  stroke5: string;
  filled5: boolean;
  fill5: string;
  strokeWidth5: string;
  stroke6: string;
  filled6: boolean;
  fill6: string;
  strokeWidth6: string;
  fillRule: FillRule;
  svgOutput: string;
  dxfOutput: string;
  errorMessage: string;
  capitalMarginFactor: number;
  capitalPaddingFactor: number;
  capitalOutlineSize: number;
  borderThickness: number;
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
  stroke4: scrilluLayerOptions["4"].stroke,
  filled4: false,
  fill4: scrilluLayerOptions["4"].fill,
  strokeWidth4: scrilluLayerOptions["4"].strokeWidth,
  stroke5: scrilluLayerOptions["5"].stroke,
  filled5: false,
  fill5: scrilluLayerOptions["5"].fill,
  strokeWidth5: scrilluLayerOptions["5"].strokeWidth,
  stroke6: scrilluLayerOptions["6"].stroke,
  filled6: false,
  fill6: scrilluLayerOptions["6"].fill,
  strokeWidth6: scrilluLayerOptions["6"].strokeWidth,
  fillRule: 'evenodd' as FillRule,
  svgOutput: '',
  dxfOutput: '',
  errorMessage: '',
  capitalMarginFactor: 0.125,
  capitalPaddingFactor: 0.2,
  capitalOutlineSize: 3,
  borderThickness: 8,
  particleType: 'cross',
  particleRadius: 4,
  gridType: 'loose' as GridType,
  gridUnitSize: 20,
  tracking: 0,
};
