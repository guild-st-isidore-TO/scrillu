// @ts-ignore
import makerjs from 'makerjs';
import * as opentype from 'opentype.js';

const apiKey = 'AIzaSyAOES8EmKhuJEnsn9kS1XKBpxxp-TgN8Jc';

export async function loadGoogleFonts() {
  const res = await fetch(`https://www.googleapis.com/webfonts/v1/webfonts?key=${apiKey}`);
  return res.json();
}

const scrilluLayerOptions = {
  '0-text': {
    className: '',
    stroke: '#000000',
    fill: '#000000',
  },
  '1-illum-background': {
    className: '',
    stroke: '#aa0000',
    fill: '#ff0000',
  },
  '2-illum-pattern': {
    className: '',
    stroke: '#00ff00',
  },
  '3-illum-letter': {
    className: '',
    stroke: '#0000ff',
    fill: '#000000',
  },
}

const renderIlluminatedCapital = (width: number, height: number, capitalCharModel: makerjs.models.Text, capitalPadding: number) => {
  const capitalCharMeasurements = makerjs.measure.modelExtents(capitalCharModel)
  const capitalCharWidth = capitalCharMeasurements?.width || 0
  const capitalCharHeight = capitalCharMeasurements?.height || 0
  const capitalBaselineAdjust = (height - capitalCharHeight) / 2

  // Setting up background
  const border = new makerjs.models.Rectangle(
    width,
    height,
  )

  // Positioning capital background
  const capitalBackgroundAdjust = [
    0,
    -capitalBaselineAdjust
  ]
  makerjs.model.move(border, capitalBackgroundAdjust);

  // Setting up pattern
  const pattern = {
    paths: {
      '0': new makerjs.paths.Line([0, 0], [width, height]),
      '1': new makerjs.paths.Line([0, height], [width, 0]),
    }
  }
  makerjs.model.move(pattern, capitalBackgroundAdjust);

  // Positioning capital letter
  const capitalCharAdjust = [
    width / 2,
    height / 2 - capitalPadding
  ]
  makerjs.model.center(capitalCharModel)
  makerjs.model.moveRelative(capitalCharModel, capitalCharAdjust);

  const capitalSubmodels = {
    background: border,
    pattern: pattern,
    character: capitalCharModel,
  }

  return capitalSubmodels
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
      filled,
      kerning,
      bezierAccuracy,
      dxfUnits,
      stroke0,
      fill0,
      stroke1,
      fill1,
      stroke2,
      stroke3,
      fill3,
      strokeWidth,
      fillRule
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
        const capitalBackground = renderIlluminatedCapital(
          capitalBackgroundWidth,
          capitalBackgroundHeight,
          capitalCharModel,
          capitalPadding,
        )

        // Set up rest of first line
        const choppedLine = line.slice(1);
        const choppedLineModel = new makerjs.models.Text(font, choppedLine, size, union, false, accuracy, { kerning });
        const choppedLineAdjust = [
          capitalBackgroundWidth + capitalMargin,
          0
        ]

        makerjs.model.move(choppedLineModel, choppedLineAdjust);

        // Create first line model from capital and chopped text
        containerModel.models[`capital_bg`] = capitalBackground.background
        containerModel.models[`capital_bg`].layer = '1-illum-background'

        containerModel.models[`capital_pattern`] = capitalBackground.pattern
        containerModel.models[`capital_pattern`].layer = '2-illum-pattern'

        containerModel.models[`capital_letter`] = capitalBackground.character
        containerModel.models[`capital_letter`].layer = '3-illum-letter'

        lineModel = choppedLineModel
      } else {
        //------------------------------
        // Regular text lines

        lineModel = new makerjs.models.Text(font, line, size, union, false, accuracy, { kerning });
        const yOffset = -lineIndex * size * lineHeight;
        makerjs.model.move(lineModel, [0, yOffset]);
      }

      containerModel.models[`line_${lineIndex}`] = lineModel;
      containerModel.models[`line_${lineIndex}`].layer = '0-text';
    });

    scrilluLayerOptions['0-text'].stroke = stroke0
    scrilluLayerOptions['0-text'].fill = filled ? fill0 : undefined
    scrilluLayerOptions['1-illum-background'].stroke = stroke1
    scrilluLayerOptions['1-illum-background'].fill = filled ? fill1 : undefined
    scrilluLayerOptions['2-illum-pattern'].stroke = stroke2
    scrilluLayerOptions['3-illum-letter'].stroke = stroke3
    scrilluLayerOptions['3-illum-letter'].fill = filled ? fill3 : undefined

    const svg = makerjs.exporter.toSVG(containerModel, {
      fill: filled ? fill0 : undefined,
      stroke: stroke0 ? stroke0 : undefined,
      strokeWidth: strokeWidth ? strokeWidth : undefined,
      fillRule: fillRule ? fillRule : undefined,
      scalingStroke: false,
      layerOptions: scrilluLayerOptions,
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
