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
        <div>
            <label>
                Stroke color 0:
                <input
                    type="color"
                    id="input-stroke"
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
                Stroke Width:
                <input
                    type="text"
                    id="input-stroke-width"
                    value={inputValues.strokeWidth}
                    onChange={(e) => setState(prev => newState(e, prev, 'strokeWidth'))}
                />
            </label>

            <label>
                fill:
                <input
                    type="checkbox"
                    id="input-filled"
                    checked={inputValues.filled === 'true'}
                    onChange={(e) => setState(prev => newState(e, prev, 'filled'))}
                />
            </label>

            <label>
                Fill color 0:
                <input
                    type="color"
                    id="input-fill-0"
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
    )
}