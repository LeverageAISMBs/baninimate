/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';

interface ControlSliderProps {
    label: string;
    value: number;
    min: number;
    max: number;
    step: number;
    onChange: (value: number) => void;
    helpText?: string;
    unit?: string;
    className?: string;
}

const ControlSlider: React.FC<ControlSliderProps> = ({ 
    label, 
    value, 
    min, 
    max, 
    step, 
    onChange, 
    helpText, 
    unit = '',
    className = ''
}) => (
    <div className={className}>
        <label htmlFor={label} className="block text-sm font-medium text-gray-300 mb-1">
            {label}
        </label>
        <div className="flex items-center gap-3">
            <input
                id={label}
                type="range"
                min={min}
                max={max}
                step={step}
                value={value}
                onChange={e => onChange(Number(e.target.value))}
                className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
            <div className="relative">
                <input
                    type="number"
                    value={value}
                    min={min}
                    max={max}
                    onChange={e => onChange(Number(e.target.value))}
                    className="w-24 bg-gray-900 text-white border border-gray-600 rounded-md px-2 py-1 text-center pr-9"
                    aria-label={`${label} value`}
                />
                {unit && <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm pointer-events-none">{unit}</span>}
            </div>
        </div>
        {helpText && <p className="text-xs text-gray-400 mt-1">{helpText}</p>}
    </div>
);

export default ControlSlider;
