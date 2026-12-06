interface LayerInputsProps {
    layerKey: string;
    inputValues: Record<string, string>;
    setState: (updater: (prev: any) => any) => void;
}

export default function LayerInputs({ layerKey, inputValues, setState }: LayerInputsProps) {
    const controlKeys: Record<string, string> = {
        stroke: `stroke${layerKey}`,
        filled: `filled${layerKey}`,
        fill: `fill${layerKey}`,
        strokeWidth: `strokeWidth${layerKey}`,
    }

    const newState = (e: React.ChangeEvent<HTMLInputElement>, prev: any, type: string) => {
        const nState = { ...prev }
        nState[controlKeys[type]] = e.target.value
        return nState
    }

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
                        onChange={(e) => setState(prev => newState(e, prev, 'stroke'))}
                    />
                    <input
                        type="text"
                        value={inputValues.stroke}
                        onChange={(e) => setState(prev => newState(e, prev, 'stroke'))}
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
                        onChange={(e) => setState(prev => newState(e, prev, 'strokeWidth'))}
                    />
                </label>

                <label>
                    Fill {layerKey}:
                    <input
                        type="checkbox"
                        id={`input-filled-${layerKey}`}
                        checked={inputValues.filled === 'true'}
                        onChange={(e) => setState(prev => newState(e, prev, 'filled'))}
                    />
                </label>

                <label>
                    Fill color {layerKey}:
                    <input
                        type="color"
                        id={`input-fill-${layerKey}`}
                        value={inputValues.fill}
                        onChange={(e) => setState(prev => newState(e, prev, 'fill'))}
                    />
                    <input
                        type="text"
                        value={inputValues.fill}
                        onChange={(e) => setState(prev => newState(e, prev, 'fill'))}
                        placeholder="#000000"
                        style={{ marginLeft: '8px', width: '80px' }}
                    />
                </label>

            </div>
        </details>
    )
}