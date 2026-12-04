type FillRule = 'nonzero' | 'evenodd';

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
  stroke0: '#000000',
  fill0: '#000000',
  stroke1: '#aa0000',
  fill1: '#ff0000',
  stroke2: '#00ff00',
  stroke3: '#0000ff',
  fill3: '#000000',
  strokeWidth: '0.25mm',
  fillRule: 'evenodd' as FillRule,
  svgOutput: '',
  dxfOutput: '',
  errorMessage: '',
};
