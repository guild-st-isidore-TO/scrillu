import { scrilluLayerOptions } from "../store/appStore";

export interface LayerInputValues {
    stroke: string;
    filled: boolean;
    fill: string;
    strokeWidth: string;
}

interface LayerInputsProps {
    layerKey: string;
    inputValues: LayerInputValues;
    onChange: (layerKey: string, detailType: string, newVal: string | boolean) => void;
}

export default function LayerInputs({ layerKey, inputValues, onChange }: LayerInputsProps) {
    return (
        <details key={`layer-details-${layerKey}`}>
            {/* @ts-ignore */}
            <summary>Layer {layerKey} - {scrilluLayerOptions[layerKey].label}</summary>
            <div>
                <label>
                    Stroke color {layerKey}:
                    <input
                        type="color"
                        id={`input-stroke-${layerKey}`}
                        value={inputValues.stroke}
                        onChange={(e) => onChange(layerKey, 'stroke', e.target.value)}
                    />
                    <input
                        type="text"
                        value={inputValues.stroke}
                        onChange={(e) => onChange(layerKey, 'stroke', e.target.value)}
                        placeholder="#000000"
                        style={{ marginLeft: '8px', width: '80px' }}
                    />
                </label>

                <label>
                    Stroke Width {layerKey}:
                    <input
                        type="text"
                        id={`input-stroke-width-${layerKey}`}
                        value={inputValues.strokeWidth}
                        onChange={(e) => onChange(layerKey, 'strokeWidth', e.target.value)}
                    />
                </label>

                <label>
                    Fill {layerKey}:
                    <input
                        type="checkbox"
                        id={`input-filled-${layerKey}`}
                        checked={inputValues.filled}
                        onChange={(e) => onChange(layerKey, 'filled', e.target.checked)}
                    />
                </label>

                <label>
                    Fill color {layerKey}:
                    <input
                        type="color"
                        id={`input-fill-${layerKey}`}
                        value={inputValues.fill}
                        onChange={(e) => onChange(layerKey, 'fill', e.target.value)}
                    />
                    <input
                        type="text"
                        value={inputValues.fill}
                        onChange={(e) => onChange(layerKey, 'fill', e.target.value)}
                        placeholder="#000000"
                        style={{ marginLeft: '8px', width: '80px' }}
                    />
                </label>

            </div>
        </details>
    )
}