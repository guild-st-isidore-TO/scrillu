// @ts-ignore
import makerjs from 'makerjs';
import * as opentype from 'opentype.js';
import { scrilluLayerOptions } from '../store/appStore';
import { renderIlluminatedCapital } from './illuminationUtils';

const apiKey = 'AIzaSyAOES8EmKhuJEnsn9kS1XKBpxxp-TgN8Jc';

export async function loadGoogleFonts() {
  const res = await fetch(`https://www.googleapis.com/webfonts/v1/webfonts?key=${apiKey}`);
  return res.json();
}

export async function renderSvg(state: any) {
  try {
    const {
      fontList,
      fontFamily,
      fontVariant,
      customFont,
      text,
      size,
      lineHeight,
      union,
      kerning,
      bezierAccuracy,
      dxfUnits,
      stroke0,
      filled0,
      fill0,
      strokeWidth0,
      stroke1,
      filled1,
      fill1,
      strokeWidth1,
      stroke2,
      filled2,
      fill2,
      strokeWidth2,
      stroke3,
      filled3,
      fill3,
      strokeWidth3,
      fillRule,
      particleType,
      particleRadius,
      gridType,
      gridUnitSize,
      tracking,
    } = state;

    let font: any;

    if (customFont) {
      font = customFont;
    } else {
      const fontItem = fontList.items.find((f: any) => f.family === fontFamily);
      if (!fontItem) return { errorMessage: 'Font not found' };

      const url = fontItem.files[fontVariant]?.replace('http:', 'https:');
      if (!url) return { errorMessage: 'Font variant not found' };

      font = await new Promise((resolve, reject) => {
        opentype.load(url, (err: any, loadedFont: any) => {
          if (err) reject(err);
          else resolve(loadedFont);
        });
      });
    }

    const lines = text.split('\n');
    const containerModel: any = { models: {} };

    const capitalSize = size * 1.375
    const capitalMargin = size / 8
    const capitalPadding = size * 0.2
    const accuracy = parseFloat(bezierAccuracy) || undefined;

    let lineModel = null
    lines.forEach((line: string, lineIndex: number) => {
      if (line.length === 0) return;

      if (lineIndex === 0) {
        //------------------------------
        // Modify first line.
        const firstLineModel: any = { models: {} };

        // Set up large capital letter
        const capitalChar = line.slice(0, 1).toLocaleUpperCase()
        const capitalCharModel = new makerjs.models.Text(font, capitalChar, capitalSize, union, false, accuracy, { kerning });
        const capitalCharMeasurements = makerjs.measure.modelExtents(capitalCharModel)
        const capitalCharWidth = capitalCharMeasurements?.width || 0
        const capitalCharHeight = capitalCharMeasurements?.height || 0

        // Set up capital background
        const capitalBackgroundWidth = capitalCharWidth + (capitalPadding * 2)
        const capitalBackgroundHeight = capitalCharHeight + (capitalPadding * 2)
        // const particleType = 'cross'
        // const particleRadius = 4
        // const gridType = 'loose'
        // const gridUnitSize = 20

        const capitalBackground = renderIlluminatedCapital(
          capitalBackgroundWidth,
          capitalBackgroundHeight,
          capitalCharModel,
          capitalPadding,
          particleType,
          particleRadius,
          gridType,
          gridUnitSize,
        )
        
        // Set up rest of first line
        const choppedLine = line.slice(1);
        // @ts-ignore
        const choppedLineModel = new makerjs.models.Text(font, choppedLine, size, union, false, accuracy, { kerning, tracking });
        const choppedLineAdjust = [
          capitalBackgroundWidth + capitalMargin,
          0
        ]

        makerjs.model.move(choppedLineModel, choppedLineAdjust);

        // Create first line model from capital and chopped text
        containerModel.models[`capital_bg`] = capitalBackground.background
        containerModel.models[`capital_bg`].layer = '1'

        containerModel.models[`capital_pattern`] = capitalBackground.pattern
        containerModel.models[`capital_pattern`].layer = '2'

        containerModel.models[`capital_letter`] = capitalBackground.character
        containerModel.models[`capital_letter`].layer = '3'

        lineModel = choppedLineModel
      } else {
        //------------------------------
        // Regular text lines
        // @ts-ignore
        lineModel = new makerjs.models.Text(font, line, size, union, false, accuracy, { kerning, tracking });
        const yOffset = -lineIndex * size * lineHeight;
        makerjs.model.move(lineModel, [0, yOffset]);
      }

      containerModel.models[`line_${lineIndex}`] = lineModel;
      containerModel.models[`line_${lineIndex}`].layer = '0';
    });

    const layerOptions = { ...scrilluLayerOptions }

    layerOptions['0'].stroke = stroke0
    layerOptions['0'].fill = filled0 ? fill0 : undefined
    layerOptions['0'].strokeWidth = strokeWidth0
    
    layerOptions['1'].stroke = stroke1
    layerOptions['1'].fill = filled1 ? fill1 : undefined
    layerOptions['1'].strokeWidth = strokeWidth1
    
    layerOptions['2'].stroke = stroke2
    layerOptions['2'].fill = filled2 ? fill2 : undefined
    layerOptions['2'].strokeWidth = strokeWidth2
    
    layerOptions['3'].stroke = stroke3
    layerOptions['3'].fill = filled3 ? fill3 : undefined
    layerOptions['3'].strokeWidth = strokeWidth3

    console.log(state)
    console.log(layerOptions)

    const svg = makerjs.exporter.toSVG(containerModel, {
      // fill: filled ? fill0 : undefined,
      // stroke: stroke0 ? stroke0 : undefined,
      // strokeWidth: strokeWidth ? strokeWidth : undefined,
      fillRule: fillRule ? fillRule : undefined,
      scalingStroke: false,
      layerOptions: layerOptions,
    });

    const dxf = makerjs.exporter.toDXF(containerModel, {
      units: dxfUnits,
      usePOLYLINE: true
    });

    return {
      svgOutput: svg,
      dxfOutput: dxf,
      errorMessage: '',
    };
  } catch (err: any) {
    return {
      errorMessage: err.toString(),
    };
  }
}
