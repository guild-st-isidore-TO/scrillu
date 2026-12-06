interface LayerInputsProps {
    layerKey: string;
    inputValues: Record<string, string>;
    onChange: (layerKey: string, detailType: string, newVal: string) => void;
}

export default function LayerInputs({ layerKey, inputValues, onChange }: LayerInputsProps) {
    // const controlKeys: Record<string, string> = {
    //     stroke: `stroke${layerKey}`,
    //     filled: `filled${layerKey}`,
    //     fill: `fill${layerKey}`,
    //     strokeWidth: `strokeWidth${layerKey}`,
    // }

    // const newState = (e: React.ChangeEvent<HTMLInputElement>, prev: any, type: string) => {
    //     const nState = { ...prev }
    //     nState[controlKeys[type]] = e.target.value
    //     return nState
    // }

    return (
        <details key={`layer-details-${layerKey}`}>
            <summary>Layer {layerKey}</summary>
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
                        checked={inputValues.filled === 'true'}
                        onChange={(e) => onChange(layerKey, 'filled', e.target.value)}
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