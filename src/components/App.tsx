import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import Output from './Output';
import { loadGoogleFonts, renderSvg } from '../lib/fontUtils';
import { defaultState } from '../store/appStore';

export default function App() {
  const [state, setState] = useState(defaultState);

  useEffect(() => {
    loadGoogleFonts().then(data => {
      setState(prev => ({ ...prev, fontList: data }));
    });
  }, []);

  useEffect(() => {
    if (state.fontList && state.fontFamily && state.fontVariant) {
      renderSvg(state).then(result => {
        setState(prev => ({ ...prev, ...result }));
      });
    }
  }, [
    state.fontList,
    state.fontFamily,
    state.fontVariant,
    state.customFont,
    state.text,
    state.size,
    state.lineHeight,
    state.union,
    state.kerning,
    state.bezierAccuracy,
    state.dxfUnits,
    state.stroke0,
    state.filled0,
    state.fill0,
    state.strokeWidth0,
    state.stroke1,
    state.filled1,
    state.fill1,
    state.strokeWidth1,
    state.stroke2,
    state.filled2,
    state.fill2,
    state.strokeWidth2,
    state.stroke3,
    state.filled3,
    state.fill3,
    state.strokeWidth3,
    state.stroke4,
    state.filled4,
    state.fill4,
    state.strokeWidth4,
    state.stroke5,
    state.filled5,
    state.fill5,
    state.strokeWidth5,
    state.stroke6,
    state.filled6,
    state.fill6,
    state.strokeWidth6,
    state.fillRule,
    state.capitalMarginFactor,
    state.capitalPaddingFactor,
    state.capitalOutlineSize,
    state.borderThickness,
    state.particleType,
    state.particleRadius,
    state.gridType,
    state.gridUnitSize,
    state.tracking,
  ]);

  return (
    <>
      <Sidebar state={state} setState={setState} />
      <Output state={state} />
    </>
  );
}
