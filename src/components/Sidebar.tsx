import React, { useMemo } from 'react';
// @ts-ignore
import makerjs from 'makerjs';
import * as opentype from 'opentype.js';
import { ExternalLink } from 'lucide-react';
import { scrilluLayerOptions, type GridType } from '../store/appStore';
import LayerInputs, { type LayerInputValues } from './LayerInputs';

interface SidebarProps {
  state: any;
  setState: (updater: (prev: any) => any) => void;
}

export default function Sidebar({ state, setState }: SidebarProps) {
  const {
    fontList,
    customFont,
    fontFamily,
    fontVariant,
    text,
    size,
    lineHeight,
    union,
    kerning,
    bezierAccuracy,
    dxfUnits,
    fillRule,
    capitalMarginFactor,
    capitalPaddingFactor,
    capitalOutlineSize,
    borderThickness,
    particleType,
    particleRadius,
    gridType,
    gridUnitSize,
    tracking,
  } = state;

  const fontVariants = fontList && fontFamily
    ? fontList.items.find((f: any) => f.family === fontFamily)?.variants || []
    : [];

  const fontOptions = useMemo(() => {
    if (!fontList) return <option>Loading fonts...</option>;
    return fontList.items.map((font: any) => (
      <option key={font.family} value={font.family}>
        {font.family}
      </option>
    ));
  }, [fontList]);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) {
      setState(prev => ({ ...prev, customFont: undefined }));
    } else {
      const buffer = await files[0].arrayBuffer();
      const font = opentype.parse(buffer);
      setState(prev => ({ ...prev, customFont: font }));
    }
  };

  const handleRemoveFont = () => {
    const fileInput = document.getElementById('font-upload') as HTMLInputElement;
    if (fileInput) fileInput.value = '';
    setState(prev => ({ ...prev, customFont: undefined }));
  };

  const handleLayerDetailChange = (layerKey: string, detailType: string, newVal: string | boolean) => {
    const controlKeys: Record<string, string> = {
      stroke: `stroke${layerKey}`,
      filled: `filled${layerKey}`,
      fill: `fill${layerKey}`,
      strokeWidth: `strokeWidth${layerKey}`,
    }

    const nState: Record<string, string | boolean> = {}
    nState[controlKeys[detailType]] = newVal

    setState(prev => ({ ...prev, ...nState }));
  }

  // Set up layer inputs
  const layerDetails = []
  for (const [layerKey, layerValues] of Object.entries(scrilluLayerOptions)) {
    const inputStrokeKey = `stroke${layerKey}`
    const inputFilledKey = `filled${layerKey}`
    const inputFillKey = `fill${layerKey}`
    const inputStrokeWidthKey = `strokeWidth${layerKey}`

    const inputStroke = state[inputStrokeKey]
    const inputFilled = state[inputFilledKey]
    const inputFill = state[inputFillKey]
    const inputStrokeWidth = state[inputStrokeWidthKey]

    const inputDetails = {
      stroke: inputStroke,
      filled: inputFilled,
      fill: inputFill,
      strokeWidth: inputStrokeWidth,
    }

    const layerDetailInputs = <LayerInputs
      key={`layer-inputs-${layerKey}`}
      layerKey={layerKey}
      inputValues={inputDetails}
      onChange={handleLayerDetailChange}
    />
    layerDetails.push(layerDetailInputs)
  }

  return (
    <aside>
      <details open>
        <summary>Font Settings</summary>
        <div>
          <div className="label-with-link">
            <label>
              Google font:
            </label>
            <a
              href="https://fonts.google.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Browse fonts <ExternalLink size={14} />
            </a>
          </div>
          <select
            id="font-select"
            value={fontFamily}
            onChange={(e) => setState(prev => ({ ...prev, fontFamily: e.target.value }))}
            disabled={!!customFont}
          >
            {fontOptions}
          </select>

          <label>
            variant:
            <select
              id="font-variant"
              value={fontVariant}
              onChange={(e) => setState(prev => ({ ...prev, fontVariant: e.target.value }))}
              disabled={!!customFont}
            >
              {fontVariants.map((variant: string) => (
                <option key={variant} value={variant}>
                  {variant}
                </option>
              ))}
            </select>
          </label>

          <label>
            (optional) upload font:
            <input
              id="font-upload"
              type="file"
              onChange={handleFileUpload}
              accept=".ttf,.otf,.woff,.woff2"
            />
          </label>
          {customFont && <button onClick={handleRemoveFont}>Remove</button>}

        </div>
      </details>

      <details open>
        <summary>Text Settings</summary>
        <div>
          <label>
            text:
            <textarea
              id="input-text"
              rows={3}
              value={text}
              onChange={(e) => setState(prev => ({ ...prev, text: e.target.value }))}
            />
          </label>

          <label>
            size:
            <input
              type="number"
              id="input-size"
              value={size}
              onChange={(e) => setState(prev => ({ ...prev, size: Number(e.target.value) }))}
            />
          </label>

          <label>
            line height:
            <span title="when you have multiline text">ℹ️</span>:
            <input
              type="number"
              id="input-line-height"
              value={lineHeight}
              onChange={(e) => setState(prev => ({ ...prev, lineHeight: Number(e.target.value) }))}
              step="0.1"
              min="0.1"
            />
          </label>
          <label>
            Tracking:
            <input
              type="number"
              id="input-tracking"
              value={tracking}
              onChange={(e) => setState(prev => ({ ...prev, tracking: Number(e.target.value) }))}
              step="0.5"
              min="0.5"
            />
          </label>

          <label>
            kerning:
            <input
              type="checkbox"
              id="input-kerning"
              checked={kerning}
              onChange={(e) => setState(prev => ({ ...prev, kerning: e.target.checked }))}
            />
          </label>

        </div>
      </details>

      <details>
        <summary>Illumination</summary>
        <div>
          <label>
            Capital Margin Factor:
            <span title="Illumination margin, as proportion of font size">ℹ️</span>:
            <input
              type="number"
              id="input-capital-margin-factor"
              value={capitalMarginFactor}
              onChange={(e) => setState(prev => ({ ...prev, capitalMarginFactor: Number(e.target.value) }))}
              step="0.01"
              min="0.1"
            />
          </label>

          <label>
            Capital Padding Factor:
            <span title="Illumination padding, as proportion of font size">ℹ️</span>:
            <input
              type="number"
              id="input-capital-padding-factor"
              value={capitalPaddingFactor}
              onChange={(e) => setState(prev => ({ ...prev, capitalPaddingFactor: Number(e.target.value) }))}
              step="0.01"
              min="0.1"
            />
          </label>

          <label>
            Capital Outline Size:
            <input
              type="number"
              id="input-capital-outline-size"
              value={capitalOutlineSize}
              onChange={(e) => setState(prev => ({ ...prev, capitalOutlineSize: Number(e.target.value) }))}
              step="1"
              min="0.1"
            />
          </label>

          <label>
            Border Thickness:
            <input
              type="number"
              id="input-border-thickness"
              value={borderThickness}
              onChange={(e) => setState(prev => ({ ...prev, borderThickness: Number(e.target.value) }))}
              step="1"
            />
          </label>

          <label>
            Particle Type:
            <select
              id="input-particle-type"
              value={particleType}
              onChange={(e) => setState(prev => ({ ...prev, particleType: e.target.value }))}
            >
              <option value="none">none</option>
              <option value="cross">cross</option>
              <option value="x">x</option>
              <option value="square">square</option>
              <option value="diamond">diamond</option>
              <option value="star">star</option>
              <option value="circle">circle</option>
            </select>
          </label>

          <label>
            Particle Radius:
            <input
              type="number"
              id="input-particle-radius"
              value={particleRadius}
              onChange={(e) => setState(prev => ({ ...prev, particleRadius: Number(e.target.value) }))}
            />
          </label>

          <label>
            Grid Type:
            <select
              id="input-grid-type"
              value={gridType}
              onChange={(e) => setState(prev => ({ ...prev, gridType: e.target.value as GridType }))}
            >
              <option value="loose">loose</option>
              <option value="tight">tight</option>
              <option value="none">none</option>
            </select>
          </label>

          <label>
            Grid Unit Size:
            <input
              type="number"
              id="input-grid-unit-size"
              value={gridUnitSize}
              onChange={(e) => setState(prev => ({ ...prev, gridUnitSize: Number(e.target.value) }))}
            />
          </label>
        </div>
      </details>

      {layerDetails}

      <details>
        <summary>Options</summary>
        <div>
          <label>
            Fill rule:
            <select
              id="input-fill-rule"
              value={fillRule}
              onChange={(e) => setState(prev => ({ ...prev, fillRule: e.target.value as 'evenodd' | 'nonzero' }))}
            >
              <option value="evenodd">evenodd</option>
              <option value="nonzero">nonzero</option>
            </select>
          </label>

          <label>
            union:
            <input
              type="checkbox"
              id="input-union"
              checked={union}
              onChange={(e) => setState(prev => ({ ...prev, union: e.target.checked }))}
            />
          </label>

          <label>
            bezier accuracy
            <span title="0.5 = accurate to half a pixel &#013;.001 = accurate to 1/1000th of a pixel &#013;smaller numbers take longer to compute &#013;leave blank for auto">ℹ️</span>:
            <input
              type="text"
              id="input-bezier-accuracy"
              placeholder="auto"
              value={bezierAccuracy}
              onChange={(e) => setState(prev => ({ ...prev, bezierAccuracy: e.target.value }))}
            />
          </label>

          <label>
            Dxf Units:
            <select
              id="dxf-units"
              value={dxfUnits}
              onChange={(e) => setState(prev => ({ ...prev, dxfUnits: e.target.value }))}
            >
              <option value="">Select units...</option>
              {Object.values(makerjs.unitType).map((unit: any) => (
                <option key={unit} value={unit}>
                  {unit}
                </option>
              ))}
            </select>
          </label>
        </div>
      </details>
    </aside >
  );
}
