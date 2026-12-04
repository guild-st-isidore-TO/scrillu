// @ts-ignore
import makerjs from 'makerjs';
import * as opentype from 'opentype.js';

const apiKey = 'AIzaSyAOES8EmKhuJEnsn9kS1XKBpxxp-TgN8Jc';

export async function loadGoogleFonts() {
  const res = await fetch(`https://www.googleapis.com/webfonts/v1/webfonts?key=${apiKey}`);
  return res.json();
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

    const capitalSize = size * 1.25
    const capitalBackgroundSize = size * 1.5
    const accuracy = parseFloat(bezierAccuracy) || undefined;

    let lineModel = null
    lines.forEach((line: string, lineIndex: number) => {
      if (line.length === 0) return;


      if (lineIndex === 0) {
        //------------------------------
        // Modify first line.
        const firstLineModel: any = { models: {} };

        // Set up large capital
        const capitalChar = line.slice(0, 1).toLocaleUpperCase()
        const capitalCharModel = new makerjs.models.Text(font, capitalChar, capitalSize, union, false, accuracy, { kerning });
        const capitalBackground = new makerjs.models.Square(capitalBackgroundSize)
        makerjs.model.addModel(firstLineModel, capitalBackground, 'firstLine_0')
        makerjs.model.addModel(firstLineModel, capitalCharModel, 'firstLine_1')
        
        // Set up reset of first line
        const capitalMargin = size
        const choppedLine = line.slice(1);
        const choppedLineModel = new makerjs.models.Text(font, choppedLine, size, union, false, accuracy, { kerning });
        makerjs.model.move(choppedLineModel, [capitalBackgroundSize + capitalMargin, 0]);
        makerjs.model.addModel(firstLineModel, choppedLineModel, 'firstLine_2')

        lineModel = firstLineModel

        // Create first line model from capital and chopped text
      } else {
        //------------------------------
        // Regular text lines

        lineModel = new makerjs.models.Text(font, line, size, union, false, accuracy, { kerning });
        const yOffset = -lineIndex * size * lineHeight;
        makerjs.model.move(lineModel, [0, yOffset]);
      }

      containerModel.models[`line_${lineIndex}`] = lineModel;
    });

    if (separate) {
      let charIndex = 0;
      for (const lineKey in containerModel.models) {
        const sepLineModel = containerModel.models[lineKey];
        for (const charKey in sepLineModel.models) {
          sepLineModel.models[charKey].layer = String(charIndex);
          charIndex++;
        }
      }
    }

    const svg = makerjs.exporter.toSVG(containerModel, {
      fill: filled ? fill : undefined,
      stroke: stroke ? stroke : undefined,
      strokeWidth: strokeWidth ? strokeWidth : undefined,
      fillRule: fillRule ? fillRule : undefined,
      scalingStroke: !strokeNonScaling,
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
