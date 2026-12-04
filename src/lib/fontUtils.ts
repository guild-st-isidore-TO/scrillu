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
  },
  '1-illum-background': {
    className: '',
    stroke: '#ff0000',
  },
  '2-illum-pattern': {
    className: '',
    stroke: '#00ff00',
  },
  '3-illum-letter': {
    className: '',
    stroke: '#0000ff',
  },
}

const renderIlluminatedCapital = (width: number, height: number, capitalCharModel: makerjs.models.Text, capitalPadding: number) => {
  console.log(capitalCharModel)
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
    const { fontList, fontFamily, fontVariant, customFont, text, size, lineHeight, union, filled, kerning, separate, bezierAccuracy, dxfUnits, fill, stroke, strokeWidth, strokeNonScaling, fillRule } = state;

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

        // makerjs.model.addModel(firstLineModel, capitalBackground.background, 'firstLine_0')
        // makerjs.model.addModel(firstLineModel, capitalBackground.character, 'firstLine_1')

        // Set up rest of first line
        const choppedLine = line.slice(1);
        const choppedLineModel = new makerjs.models.Text(font, choppedLine, size, union, false, accuracy, { kerning });
        const choppedLineAdjust = [
          capitalBackgroundWidth + capitalMargin,
          0
        ]

        makerjs.model.move(choppedLineModel, choppedLineAdjust);
        // makerjs.model.addModel(firstLineModel, choppedLineModel, 'firstLine_2')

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

    // if (separate) {
    //   containerModel.models['capital_0'].layer = 'capital_base'
    //   containerModel.models['capital_1'].layer = 'capital_base'

    //   let charIndex = 0;
    //   for (const capOrLineKey in containerModel.models) {
    //     if (capOrLineKey.startsWith('line')) {
    //       const sepLineModel = containerModel.models[capOrLineKey];
    //       for (const charKey in sepLineModel.models) {
    //         sepLineModel.models[charKey].layer = `${capOrLineKey}_${String(charIndex)}`;
    //         charIndex++;
    //       }
    //     }
    //   }
    // }

    console.log(containerModel)
    scrilluLayerOptions['0-text'].stroke = stroke
    const svg = makerjs.exporter.toSVG(containerModel, {
      fill: filled ? fill : undefined,
      stroke: stroke ? stroke : undefined,
      strokeWidth: strokeWidth ? strokeWidth : undefined,
      fillRule: fillRule ? fillRule : undefined,
      scalingStroke: !strokeNonScaling,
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
