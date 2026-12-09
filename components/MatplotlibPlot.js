'use client';

import React from 'react';

const cardStyle = {
    background: '#0d131f',
    border: '1px solid rgba(99, 102, 241, 0.25)',
    borderRadius: '12px',
    padding: '1.25rem',
    margin: '1.25rem 0',
    color: '#e2e8f0',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.35)'
};

const headerStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '0.5rem',
    marginBottom: '1rem',
    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
    paddingBottom: '0.75rem'
};

function Badge({ text, color = '#10b981', bg = 'rgba(16, 185, 129, 0.15)', border = 'rgba(16, 185, 129, 0.3)' }) {
    return (
        <span style={{
            background: bg,
            color,
            border: `1px solid ${border}`,
            borderRadius: '6px',
            fontSize: '0.75rem',
            fontWeight: '700',
            padding: '0.2rem 0.6rem'
        }}>
            {text}
        </span>
    );
}

function DualPlot({ title1, title2, yTicks1, yTicks2, train1, val1, train2, val2, xLabels = ['1', '2', '3', '4', '5'], xTitle = 'Epochs', yTitle1 = 'Accuracy', yTitle2 = 'Loss' }) {
    const xCoords = xLabels.map((_, idx) =>
        xLabels.length === 1 ? 170 : 45 + (idx * 250) / (xLabels.length - 1)
    );

    const buildPoints = (vals) =>
        vals.map((v, idx) => `${xCoords[idx].toFixed(1)},${v.toFixed(1)}`).join(' ');

    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '1rem' }}>
            {/* Subplot 1 */}
            <div style={{ background: '#090d16', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                <div style={{ textAlign: 'center', fontWeight: 'bold', fontSize: '0.92rem', color: '#f8fafc', marginBottom: '0.5rem' }}>
                    {title1}
                </div>
                <svg viewBox="0 0 320 220" style={{ width: '100%', height: 'auto', display: 'block' }}>
                    <rect x="45" y="20" width="250" height="160" fill="rgba(255,255,255,0.015)" stroke="rgba(255,255,255,0.06)" />
                    <line x1="45" y1="180" x2="295" y2="180" stroke="#64748b" strokeWidth="1.5" />
                    <line x1="45" y1="20" x2="45" y2="180" stroke="#64748b" strokeWidth="1.5" />
                    {xLabels.map((lbl, idx) => (
                        <text key={idx} x={xCoords[idx]} y="196" fill="#94a3b8" fontSize="10" textAnchor="middle">{lbl}</text>
                    ))}
                    <text x="170" y="214" fill="#cbd5e1" fontSize="11" fontWeight="600" textAnchor="middle">{xTitle}</text>
                    {yTicks1.map((t, idx) => {
                        const yPos = 180 - (idx * 155) / (yTicks1.length - 1);
                        return (
                            <g key={idx}>
                                <line x1="45" y1={yPos} x2="295" y2={yPos} stroke="rgba(255,255,255,0.04)" />
                                <text x="38" y={yPos + 3} fill="#94a3b8" fontSize="9.5" textAnchor="end">{t}</text>
                            </g>
                        );
                    })}
                    <text x="12" y="100" fill="#cbd5e1" fontSize="10.5" fontWeight="600" textAnchor="middle" transform="rotate(-90 12 100)">{yTitle1}</text>
                    <polyline fill="none" stroke="#3b82f6" strokeWidth="2.5" points={buildPoints(train1)} />
                    {train1.map((y, i) => <circle key={i} cx={xCoords[i]} cy={y} r="3.5" fill="#3b82f6" />)}
                    {val1 && (
                        <>
                            <polyline fill="none" stroke="#f97316" strokeWidth="2.5" strokeDasharray="4,2" points={buildPoints(val1)} />
                            {val1.map((y, i) => <circle key={i} cx={xCoords[i]} cy={y} r="3.5" fill="#f97316" />)}
                        </>
                    )}
                    <rect x="165" y="130" width="124" height={val1 ? 40 : 24} rx="4" fill="rgba(15, 23, 42, 0.9)" stroke="rgba(255, 255, 255, 0.15)" />
                    <line x1="172" y1="142" x2="188" y2="142" stroke="#3b82f6" strokeWidth="2.5" />
                    <text x="193" y="145" fill="#e2e8f0" fontSize="9">Training</text>
                    {val1 && (
                        <>
                            <line x1="172" y1="158" x2="188" y2="158" stroke="#f97316" strokeWidth="2.5" strokeDasharray="3,2" />
                            <text x="193" y="161" fill="#e2e8f0" fontSize="9">Validation</text>
                        </>
                    )}
                </svg>
            </div>

            {/* Subplot 2 */}
            <div style={{ background: '#090d16', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                <div style={{ textAlign: 'center', fontWeight: 'bold', fontSize: '0.92rem', color: '#f8fafc', marginBottom: '0.5rem' }}>
                    {title2}
                </div>
                <svg viewBox="0 0 320 220" style={{ width: '100%', height: 'auto', display: 'block' }}>
                    <rect x="45" y="20" width="250" height="160" fill="rgba(255,255,255,0.015)" stroke="rgba(255,255,255,0.06)" />
                    <line x1="45" y1="180" x2="295" y2="180" stroke="#64748b" strokeWidth="1.5" />
                    <line x1="45" y1="20" x2="45" y2="180" stroke="#64748b" strokeWidth="1.5" />
                    {xLabels.map((lbl, idx) => (
                        <text key={idx} x={xCoords[idx]} y="196" fill="#94a3b8" fontSize="10" textAnchor="middle">{lbl}</text>
                    ))}
                    <text x="170" y="214" fill="#cbd5e1" fontSize="11" fontWeight="600" textAnchor="middle">{xTitle}</text>
                    {yTicks2.map((t, idx) => {
                        const yPos = 180 - (idx * 155) / (yTicks2.length - 1);
                        return (
                            <g key={idx}>
                                <line x1="45" y1={yPos} x2="295" y2={yPos} stroke="rgba(255,255,255,0.04)" />
                                <text x="38" y={yPos + 3} fill="#94a3b8" fontSize="9.5" textAnchor="end">{t}</text>
                            </g>
                        );
                    })}
                    <text x="12" y="100" fill="#cbd5e1" fontSize="10.5" fontWeight="600" textAnchor="middle" transform="rotate(-90 12 100)">{yTitle2}</text>
                    <polyline fill="none" stroke="#3b82f6" strokeWidth="2.5" points={buildPoints(train2)} />
                    {train2.map((y, i) => <circle key={i} cx={xCoords[i]} cy={y} r="3.5" fill="#3b82f6" />)}
                    {val2 && (
                        <>
                            <polyline fill="none" stroke="#f97316" strokeWidth="2.5" strokeDasharray="4,2" points={buildPoints(val2)} />
                            {val2.map((y, i) => <circle key={i} cx={xCoords[i]} cy={y} r="3.5" fill="#f97316" />)}
                        </>
                    )}
                    <rect x="165" y="28" width="124" height={val2 ? 40 : 24} rx="4" fill="rgba(15, 23, 42, 0.9)" stroke="rgba(255, 255, 255, 0.15)" />
                    <line x1="172" y1="40" x2="188" y2="40" stroke="#3b82f6" strokeWidth="2.5" />
                    <text x="193" y="43" fill="#e2e8f0" fontSize="9">Training</text>
                    {val2 && (
                        <>
                            <line x1="172" y1="56" x2="188" y2="56" stroke="#f97316" strokeWidth="2.5" strokeDasharray="3,2" />
                            <text x="193" y="59" fill="#e2e8f0" fontSize="9">Validation</text>
                        </>
                    )}
                </svg>
            </div>
        </div>
    );
}

export default function MatplotlibPlot({ plotType, questionId }) {
    // Q1: OR Gate | Q2: AND Gate
    if (plotType === 'or_gate' || plotType === 'and_gate' || questionId === 'q1' || questionId === 'q2') {
        const isAnd = plotType === 'and_gate' || questionId === 'q2';
        const title = isAnd
            ? 'Perceptron Learning — AND Gate Decision Boundary'
            : 'Perceptron Learning — OR Gate Decision Boundary';
        const lineCoords = isAnd
            ? { x1: 185, y1: 25, x2: 500, y2: 265, label: 'Decision Boundary (w₁x₁ + w₂x₂ + b = 0)' }
            : { x1: 48, y1: 242, x2: 145, y2: 312, label: 'Decision Boundary (w₁x₁ + w₂x₂ + b = 0)' };

        const points = [
            { x: 60, y: 300, label: '(0, 0)', cls: 0 },
            { x: 60, y: 30, label: '(0, 1)', cls: isAnd ? 0 : 1 },
            { x: 500, y: 300, label: '(1, 0)', cls: isAnd ? 0 : 1 },
            { x: 500, y: 30, label: '(1, 1)', cls: 1 }
        ];

        return (
            <div style={cardStyle}>
                <div style={headerStyle}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontSize: '1.25rem' }}>📊</span>
                        <span style={{ fontWeight: '700', fontSize: '1rem', color: '#f8fafc' }}>{title}</span>
                    </div>
                    <Badge text={isAnd ? 'Output: [0, 0, 0, 1]' : 'Output: [0, 1, 1, 1]'} />
                </div>

                <div style={{ width: '100%', overflowX: 'auto' }}>
                    <svg viewBox="0 0 560 360" style={{ width: '100%', maxWidth: '560px', display: 'block', margin: '0 auto', background: '#090d16', borderRadius: '8px' }}>
                        <defs>
                            <pattern id={`grid_${isAnd ? 'and' : 'or'}`} width="44" height="45" patternUnits="userSpaceOnUse">
                                <path d="M 44 0 L 0 0 0 45" fill="none" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1" />
                            </pattern>
                        </defs>
                        <rect x="60" y="30" width="440" height="270" fill={`url(#grid_${isAnd ? 'and' : 'or'})`} />
                        <line x1="60" y1="300" x2="500" y2="300" stroke="#94a3b8" strokeWidth="2" />
                        <line x1="60" y1="30" x2="60" y2="300" stroke="#94a3b8" strokeWidth="2" />

                        <text x="60" y="324" fill="#94a3b8" fontSize="11" textAnchor="middle">0.0</text>
                        <text x="280" y="324" fill="#94a3b8" fontSize="11" textAnchor="middle">0.5</text>
                        <text x="500" y="324" fill="#94a3b8" fontSize="11" textAnchor="middle">1.0</text>
                        <text x="280" y="348" fill="#cbd5e1" fontSize="12.5" fontWeight="bold" textAnchor="middle">Input 1</text>

                        <text x="42" y="304" fill="#94a3b8" fontSize="11" textAnchor="end">0.0</text>
                        <text x="42" y="168" fill="#94a3b8" fontSize="11" textAnchor="end">0.5</text>
                        <text x="42" y="34" fill="#94a3b8" fontSize="11" textAnchor="end">1.0</text>
                        <text x="16" y="165" fill="#cbd5e1" fontSize="12.5" fontWeight="bold" textAnchor="middle" transform="rotate(-90 16 165)">Input 2</text>

                        {/* Decision Boundary */}
                        <line x1={lineCoords.x1} y1={lineCoords.y1} x2={lineCoords.x2} y2={lineCoords.y2} stroke="#10b981" strokeWidth="3" />
                        <text x={isAnd ? 225 : 155} y={isAnd ? 82 : 282} fill="#34d399" fontSize="11" fontWeight="bold">
                            Decision Boundary
                        </text>

                        {/* Data Points */}
                        {points.map((pt, idx) => (
                            <g key={idx}>
                                <circle
                                    cx={pt.x}
                                    cy={pt.y}
                                    r="9"
                                    fill={pt.cls === 1 ? '#ef4444' : '#3b82f6'}
                                    stroke="#ffffff"
                                    strokeWidth="2"
                                />
                                <text
                                    x={pt.x > 250 ? pt.x - 16 : pt.x + 16}
                                    y={pt.y < 100 ? pt.y + 4 : pt.y - 12}
                                    fill={pt.cls === 1 ? '#fca5a5' : '#93c5fd'}
                                    fontSize="11"
                                    fontWeight="bold"
                                    textAnchor={pt.x > 250 ? 'end' : 'start'}
                                >
                                    {pt.label} → {pt.cls}
                                </text>
                            </g>
                        ))}

                        {/* Legend */}
                        <rect x="290" y="45" width="195" height="58" rx="6" fill="rgba(15, 23, 42, 0.9)" stroke="rgba(255, 255, 255, 0.15)" />
                        <circle cx="306" cy="62" r="5" fill="#3b82f6" />
                        <text x="318" y="66" fill="#e2e8f0" fontSize="10.5">Output 0 (False)</text>
                        <circle cx="306" cy="83" r="5" fill="#ef4444" />
                        <text x="318" y="87" fill="#e2e8f0" fontSize="10.5">Output 1 (True)</text>
                    </svg>
                </div>
            </div>
        );
    }

    // Q3: NOT Gate
    if (plotType === 'not_gate' || questionId === 'q3') {
        return (
            <div style={cardStyle}>
                <div style={headerStyle}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontSize: '1.25rem' }}>📊</span>
                        <span style={{ fontWeight: '700', fontSize: '1rem', color: '#f8fafc' }}>
                            Perceptron Learning — NOT Gate Decision Boundary
                        </span>
                    </div>
                    <Badge text="Output: [1, 0]" />
                </div>

                <div style={{ width: '100%', overflowX: 'auto' }}>
                    <svg viewBox="0 0 540 310" style={{ width: '100%', maxWidth: '540px', display: 'block', margin: '0 auto', background: '#090d16', borderRadius: '8px' }}>
                        <rect x="65" y="25" width="430" height="230" fill="rgba(255,255,255,0.015)" stroke="rgba(255,255,255,0.06)" />
                        <line x1="65" y1="255" x2="495" y2="255" stroke="#94a3b8" strokeWidth="2" />
                        <line x1="65" y1="25" x2="65" y2="255" stroke="#94a3b8" strokeWidth="2" />

                        <text x="150" y="275" fill="#94a3b8" fontSize="11" textAnchor="middle">0.0</text>
                        <text x="275" y="275" fill="#94a3b8" fontSize="11" textAnchor="middle">0.5</text>
                        <text x="400" y="275" fill="#94a3b8" fontSize="11" textAnchor="middle">1.0</text>
                        <text x="280" y="298" fill="#cbd5e1" fontSize="12" fontWeight="bold" textAnchor="middle">Input</text>

                        <text x="52" y="245" fill="#94a3b8" fontSize="11" textAnchor="end">0</text>
                        <text x="52" y="55" fill="#94a3b8" fontSize="11" textAnchor="end">1</text>
                        <text x="20" y="145" fill="#cbd5e1" fontSize="12" fontWeight="bold" textAnchor="middle" transform="rotate(-90 20 145)">Output</text>

                        {/* Vertical Decision Boundary at x = 0.5 */}
                        <line x1="275" y1="25" x2="275" y2="255" stroke="#ef4444" strokeWidth="3" strokeDasharray="6,4" />
                        <text x="286" y="45" fill="#f87171" fontSize="11" fontWeight="bold">Decision Boundary (-b / w[0] = 0.5)</text>

                        {/* Points: (0, 1) and (1, 0) */}
                        <circle cx="150" cy="52" r="9" fill="#3b82f6" stroke="#ffffff" strokeWidth="2" />
                        <text x="150" y="38" fill="#93c5fd" fontSize="11" fontWeight="bold" textAnchor="middle">(0 → 1)</text>

                        <circle cx="400" cy="240" r="9" fill="#3b82f6" stroke="#ffffff" strokeWidth="2" />
                        <text x="400" y="224" fill="#93c5fd" fontSize="11" fontWeight="bold" textAnchor="middle">(1 → 0)</text>
                    </svg>
                </div>
            </div>
        );
    }

    // Q4: ANN Using Keras (Network Graph + Training Accuracy Curve)
    if (plotType === 'ann_keras' || questionId === 'q4') {
        const inputs = [
            { id: 'i1', x: 75, y: 80 },
            { id: 'i2', x: 75, y: 170 }
        ];
        const hidden = [
            { id: 'h1', x: 240, y: 40 },
            { id: 'h2', x: 240, y: 100 },
            { id: 'h3', x: 240, y: 160 },
            { id: 'h4', x: 240, y: 220 }
        ];
        const output = { id: 'o', x: 410, y: 130 };
        const inWeights = [
            ['0.5', '0.8', '0.4', '0.1'],
            ['0.9', '0.6', '0.3', '0.2']
        ];
        const outWeights = ['0.7', '0.3', '0.5', '0.2'];

        return (
            <div style={cardStyle}>
                <div style={headerStyle}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontSize: '1.25rem' }}>🧠</span>
                        <span style={{ fontWeight: '700', fontSize: '1rem', color: '#f8fafc' }}>
                            ANN Architecture (2 → 4 → 1) &amp; Training Accuracy
                        </span>
                    </div>
                    <Badge text="500 Epochs • XOR" color="#60a5fa" bg="rgba(59,130,246,0.15)" border="rgba(59,130,246,0.3)" />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '1rem' }}>
                    {/* ANN Network Diagram */}
                    <div style={{ background: '#090d16', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                        <div style={{ textAlign: 'center', fontWeight: 'bold', fontSize: '0.9rem', color: '#f8fafc', marginBottom: '0.4rem' }}>
                            ANN Architecture Diagram
                        </div>
                        <svg viewBox="0 0 470 265" style={{ width: '100%', height: 'auto', display: 'block' }}>
                            {inputs.map((inp, iIdx) =>
                                hidden.map((hid, hIdx) => (
                                    <g key={`${inp.id}-${hid.id}`}>
                                        <line x1={inp.x} y1={inp.y} x2={hid.x} y2={hid.y} stroke="rgba(148, 163, 184, 0.45)" strokeWidth="1.4" />
                                        <text
                                            x={(inp.x + hid.x) / 2 - 8}
                                            y={(inp.y + hid.y) / 2 - 3}
                                            fill="#94a3b8"
                                            fontSize="9"
                                        >
                                            {inWeights[iIdx][hIdx]}
                                        </text>
                                    </g>
                                ))
                            )}
                            {hidden.map((hid, hIdx) => (
                                <g key={`${hid.id}-o`}>
                                    <line x1={hid.x} y1={hid.y} x2={output.x} y2={output.y} stroke="rgba(148, 163, 184, 0.45)" strokeWidth="1.4" />
                                    <text
                                        x={(hid.x + output.x) / 2}
                                        y={(hid.y + output.y) / 2 - 4}
                                        fill="#94a3b8"
                                        fontSize="9"
                                    >
                                        {outWeights[hIdx]}
                                    </text>
                                </g>
                            ))}

                            {inputs.map(inp => (
                                <g key={inp.id}>
                                    <circle cx={inp.x} cy={inp.y} r="20" fill="#ef4444" stroke="#fca5a5" strokeWidth="2" />
                                    <text x={inp.x} y={inp.y + 4} fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle">{inp.id}</text>
                                </g>
                            ))}
                            {hidden.map(hid => (
                                <g key={hid.id}>
                                    <circle cx={hid.x} cy={hid.y} r="20" fill="#f97316" stroke="#fdba74" strokeWidth="2" />
                                    <text x={hid.x} y={hid.y + 4} fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle">{hid.id}</text>
                                </g>
                            ))}
                            <circle cx={output.x} cy={output.y} r="20" fill="#06b6d4" stroke="#a5f3fc" strokeWidth="2" />
                            <text x={output.x} y={output.y + 4} fill="#0f172a" fontSize="13" fontWeight="bold" textAnchor="middle">o</text>

                            <text x="75" y="255" fill="#fca5a5" fontSize="10.5" fontWeight="bold" textAnchor="middle">Input Layer</text>
                            <text x="240" y="255" fill="#fdba74" fontSize="10.5" fontWeight="bold" textAnchor="middle">Hidden Layer (ReLU)</text>
                            <text x="410" y="255" fill="#67e8f9" fontSize="10.5" fontWeight="bold" textAnchor="middle">Output (Sigmoid)</text>
                        </svg>
                    </div>

                    {/* Training Accuracy Plot */}
                    <div style={{ background: '#090d16', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                        <div style={{ textAlign: 'center', fontWeight: 'bold', fontSize: '0.9rem', color: '#f8fafc', marginBottom: '0.4rem' }}>
                            ANN Training Accuracy (500 Epochs)
                        </div>
                        <svg viewBox="0 0 320 220" style={{ width: '100%', height: 'auto', display: 'block' }}>
                            <rect x="45" y="20" width="250" height="160" fill="rgba(255,255,255,0.015)" stroke="rgba(255,255,255,0.06)" />
                            <line x1="45" y1="180" x2="295" y2="180" stroke="#64748b" strokeWidth="1.5" />
                            <line x1="45" y1="20" x2="45" y2="180" stroke="#64748b" strokeWidth="1.5" />

                            <text x="45" y="196" fill="#94a3b8" fontSize="10" textAnchor="middle">0</text>
                            <text x="108" y="196" fill="#94a3b8" fontSize="10" textAnchor="middle">125</text>
                            <text x="170" y="196" fill="#94a3b8" fontSize="10" textAnchor="middle">250</text>
                            <text x="233" y="196" fill="#94a3b8" fontSize="10" textAnchor="middle">375</text>
                            <text x="295" y="196" fill="#94a3b8" fontSize="10" textAnchor="middle">500</text>
                            <text x="170" y="214" fill="#cbd5e1" fontSize="11" fontWeight="600" textAnchor="middle">Epochs</text>

                            <text x="38" y="182" fill="#94a3b8" fontSize="10" textAnchor="end">0.50</text>
                            <text x="38" y="102" fill="#94a3b8" fontSize="10" textAnchor="end">0.75</text>
                            <text x="38" y="25" fill="#94a3b8" fontSize="10" textAnchor="end">1.00</text>
                            <text x="12" y="100" fill="#cbd5e1" fontSize="10.5" fontWeight="600" textAnchor="middle" transform="rotate(-90 12 100)">Accuracy</text>

                            <path
                                d="M 45,178 L 85,178 L 95,102 L 135,102 L 150,24 L 295,24"
                                fill="none"
                                stroke="#3b82f6"
                                strokeWidth="2.5"
                            />
                        </svg>
                    </div>
                </div>
            </div>
        );
    }

    // Q5: CNN MNIST
    if (plotType === 'cnn_mnist' || questionId === 'q5') {
        const digits = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
        return (
            <div style={cardStyle}>
                <div style={headerStyle}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontSize: '1.25rem' }}>🖼️</span>
                        <span style={{ fontWeight: '700', fontSize: '1rem', color: '#f8fafc' }}>
                            MNIST Sample Digits &amp; CNN Training Curves
                        </span>
                    </div>
                    <Badge text="Test Accuracy: ~0.98" />
                </div>

                <div style={{ marginBottom: '1.25rem' }}>
                    <div style={{ fontSize: '0.82rem', fontWeight: '700', color: '#94a3b8', marginBottom: '0.6rem' }}>
                        Sample MNIST Handwritten Digits (28 × 28 Grayscale, Classes 0–9)
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(60px, 1fr))', gap: '0.5rem' }}>
                        {digits.map((d) => (
                            <div key={d} style={{
                                background: '#090d16',
                                border: '1px solid rgba(255,255,255,0.08)',
                                borderRadius: '8px',
                                padding: '0.5rem',
                                textAlign: 'center'
                            }}>
                                <div style={{ fontSize: '0.7rem', color: '#94a3b8', marginBottom: '0.25rem' }}>Num: {d}</div>
                                <div style={{
                                    fontFamily: 'Georgia, serif',
                                    fontSize: '1.65rem',
                                    fontWeight: 'bold',
                                    color: '#f8fafc',
                                    background: '#020617',
                                    borderRadius: '6px',
                                    padding: '0.25rem 0',
                                    border: '1px solid rgba(255,255,255,0.05)'
                                }}>
                                    {d}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <DualPlot
                    title1="CNN Accuracy"
                    title2="CNN Loss"
                    yTicks1={['0.90', '0.93', '0.96', '0.99']}
                    yTicks2={['0.02', '0.10', '0.20', '0.30']}
                    train1={[132, 68, 48, 36, 28]}
                    val1={[90, 56, 46, 38, 35]}
                    train2={[55, 118, 145, 160, 169]}
                    val2={[96, 130, 148, 158, 163]}
                />
            </div>
        );
    }

    // Q6: Cat vs Dog CNN
    if (plotType === 'cnn_cat_dog' || questionId === 'q6') {
        return (
            <div style={cardStyle}>
                <div style={headerStyle}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontSize: '1.25rem' }}>🐾</span>
                        <span style={{ fontWeight: '700', fontSize: '1rem', color: '#f8fafc' }}>
                            Cats vs Dogs Classes &amp; CNN Accuracy / Loss Curves
                        </span>
                    </div>
                    <Badge text="Binary Classification (128×128×3)" color="#c084fc" bg="rgba(168,85,247,0.15)" border="rgba(168,85,247,0.3)" />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.75rem', marginBottom: '1.25rem' }}>
                    <div style={{ background: '#090d16', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', padding: '0.9rem', textAlign: 'center' }}>
                        <div style={{ fontSize: '2.5rem' }}>🐱</div>
                        <div style={{ fontWeight: '700', fontSize: '0.9rem', color: '#f8fafc', marginTop: '0.3rem' }}>Cat (Class 0)</div>
                        <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Sigmoid Output &lt; 0.5</div>
                    </div>
                    <div style={{ background: '#090d16', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', padding: '0.9rem', textAlign: 'center' }}>
                        <div style={{ fontSize: '2.5rem' }}>🐶</div>
                        <div style={{ fontWeight: '700', fontSize: '0.9rem', color: '#f8fafc', marginTop: '0.3rem' }}>Dog (Class 1)</div>
                        <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Sigmoid Output ≥ 0.5</div>
                    </div>
                </div>

                <DualPlot
                    title1="Model Accuracy"
                    title2="Model Loss"
                    yTicks1={['0.55', '0.65', '0.75', '0.85']}
                    yTicks2={['0.35', '0.45', '0.55', '0.68']}
                    train1={[155, 118, 86, 62, 42]}
                    val1={[145, 115, 95, 82, 74]}
                    train2={[40, 82, 115, 138, 158]}
                    val2={[54, 88, 108, 122, 132]}
                />
            </div>
        );
    }

    // Q7: LeNet Hyperparameters
    if (plotType === 'lenet_hyperparams' || questionId === 'q7') {
        return (
            <div style={cardStyle}>
                <div style={headerStyle}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontSize: '1.25rem' }}>🎛️</span>
                        <span style={{ fontWeight: '700', fontSize: '1rem', color: '#f8fafc' }}>
                            LeNet Hyperparameter Experiment (Batch Size vs Validation Accuracy)
                        </span>
                    </div>
                    <Badge text="Epochs: 5 • SGD Optimizer" color="#fbbf24" bg="rgba(245,158,11,0.15)" border="rgba(245,158,11,0.3)" />
                </div>

                <div style={{ background: '#090d16', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                    <svg viewBox="0 0 540 260" style={{ width: '100%', maxWidth: '540px', display: 'block', margin: '0 auto' }}>
                        <rect x="65" y="25" width="430" height="185" fill="rgba(255,255,255,0.015)" stroke="rgba(255,255,255,0.06)" />
                        <line x1="65" y1="210" x2="495" y2="210" stroke="#64748b" strokeWidth="1.5" />
                        <line x1="65" y1="25" x2="65" y2="210" stroke="#64748b" strokeWidth="1.5" />

                        <text x="100" y="228" fill="#94a3b8" fontSize="11" textAnchor="middle">32</text>
                        <text x="275" y="228" fill="#94a3b8" fontSize="11" textAnchor="middle">64</text>
                        <text x="450" y="228" fill="#94a3b8" fontSize="11" textAnchor="middle">128</text>
                        <text x="280" y="250" fill="#cbd5e1" fontSize="12" fontWeight="600" textAnchor="middle">Batch Size</text>

                        <text x="55" y="212" fill="#94a3b8" fontSize="10" textAnchor="end">0.90</text>
                        <text x="55" y="152" fill="#94a3b8" fontSize="10" textAnchor="end">0.93</text>
                        <text x="55" y="92" fill="#94a3b8" fontSize="10" textAnchor="end">0.96</text>
                        <text x="55" y="34" fill="#94a3b8" fontSize="10" textAnchor="end">0.99</text>
                        <text x="16" y="120" fill="#cbd5e1" fontSize="11.5" fontWeight="600" textAnchor="middle" transform="rotate(-90 16 120)">Validation Accuracy</text>

                        {/* LR = 0.01 */}
                        <polyline fill="none" stroke="#3b82f6" strokeWidth="2.5" points="100,108 275,136 450,180" />
                        <circle cx="100" cy="108" r="4.5" fill="#3b82f6" />
                        <circle cx="275" cy="136" r="4.5" fill="#3b82f6" />
                        <circle cx="450" cy="180" r="4.5" fill="#3b82f6" />

                        {/* LR = 0.05 */}
                        <polyline fill="none" stroke="#f97316" strokeWidth="2.5" points="100,52 275,68 450,88" />
                        <circle cx="100" cy="52" r="4.5" fill="#f97316" />
                        <circle cx="275" cy="68" r="4.5" fill="#f97316" />
                        <circle cx="450" cy="88" r="4.5" fill="#f97316" />

                        {/* LR = 0.1 */}
                        <polyline fill="none" stroke="#10b981" strokeWidth="2.5" points="100,40 275,48 450,64" />
                        <circle cx="100" cy="40" r="4.5" fill="#10b981" />
                        <circle cx="275" cy="48" r="4.5" fill="#10b981" />
                        <circle cx="450" cy="64" r="4.5" fill="#10b981" />

                        {/* Legend */}
                        <rect x="370" y="135" width="115" height="62" rx="6" fill="rgba(15, 23, 42, 0.92)" stroke="rgba(255,255,255,0.15)" />
                        <line x1="380" y1="150" x2="398" y2="150" stroke="#3b82f6" strokeWidth="2.5" />
                        <text x="405" y="153" fill="#e2e8f0" fontSize="10">LR = 0.01</text>
                        <line x1="380" y1="168" x2="398" y2="168" stroke="#f97316" strokeWidth="2.5" />
                        <text x="405" y="171" fill="#e2e8f0" fontSize="10">LR = 0.05</text>
                        <line x1="380" y1="186" x2="398" y2="186" stroke="#10b981" strokeWidth="2.5" />
                        <text x="405" y="189" fill="#e2e8f0" fontSize="10">LR = 0.1</text>
                    </svg>
                </div>
            </div>
        );
    }

    // Q8: RNN Time Series Prediction
    if (plotType === 'rnn_timeseries' || questionId === 'q8') {
        const actualPts = [];
        const predPts = [];
        for (let i = 0; i <= 60; i++) {
            const t = i / 60;
            const x = 55 + t * 440;
            const angle = t * 3 * Math.PI - 0.7;
            const yAct = 130 - Math.sin(angle) * 85;
            const yPred = 130 - Math.sin(angle - 0.06) * 82;
            actualPts.push(`${x.toFixed(1)},${yAct.toFixed(1)}`);
            predPts.push(`${x.toFixed(1)},${yPred.toFixed(1)}`);
        }

        return (
            <div style={cardStyle}>
                <div style={headerStyle}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontSize: '1.25rem' }}>🌊</span>
                        <span style={{ fontWeight: '700', fontSize: '1rem', color: '#f8fafc' }}>
                            Time Series Prediction Using RNN (Actual vs Predicted Values)
                        </span>
                    </div>
                    <Badge text="SimpleRNN(50) • 30 Epochs" />
                </div>

                <div style={{ background: '#090d16', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                    <svg viewBox="0 0 540 265" style={{ width: '100%', maxWidth: '540px', display: 'block', margin: '0 auto' }}>
                        <rect x="55" y="25" width="440" height="205" fill="rgba(255,255,255,0.015)" stroke="rgba(255,255,255,0.06)" />
                        <line x1="55" y1="130" x2="495" y2="130" stroke="rgba(255,255,255,0.12)" strokeDasharray="3,3" />
                        <line x1="55" y1="230" x2="495" y2="230" stroke="#64748b" strokeWidth="1.5" />
                        <line x1="55" y1="25" x2="55" y2="230" stroke="#64748b" strokeWidth="1.5" />

                        <text x="45" y="48" fill="#94a3b8" fontSize="10" textAnchor="end">1.00</text>
                        <text x="45" y="133" fill="#94a3b8" fontSize="10" textAnchor="end">0.00</text>
                        <text x="45" y="218" fill="#94a3b8" fontSize="10" textAnchor="end">-1.00</text>
                        <text x="15" y="130" fill="#cbd5e1" fontSize="11.5" fontWeight="600" textAnchor="middle" transform="rotate(-90 15 130)">Value</text>
                        <text x="275" y="254" fill="#cbd5e1" fontSize="11.5" fontWeight="600" textAnchor="middle">Time Steps</text>

                        <polyline fill="none" stroke="#3b82f6" strokeWidth="2.5" points={actualPts.join(' ')} />
                        <polyline fill="none" stroke="#f59e0b" strokeWidth="2.2" strokeDasharray="5,3" points={predPts.join(' ')} />

                        <rect x="365" y="34" width="122" height="44" rx="6" fill="rgba(15, 23, 42, 0.9)" stroke="rgba(255,255,255,0.15)" />
                        <line x1="374" y1="49" x2="394" y2="49" stroke="#3b82f6" strokeWidth="2.5" />
                        <text x="401" y="53" fill="#e2e8f0" fontSize="10">Actual Values</text>
                        <line x1="374" y1="67" x2="394" y2="67" stroke="#f59e0b" strokeWidth="2.2" strokeDasharray="4,2" />
                        <text x="401" y="71" fill="#e2e8f0" fontSize="10">Predicted Values</text>
                    </svg>
                </div>
            </div>
        );
    }

    // Q9: RNN IMDB | Q10: LSTM IMDB
    if (plotType === 'rnn_imdb' || plotType === 'lstm_imdb' || questionId === 'q9' || questionId === 'q10') {
        const isLstm = plotType === 'lstm_imdb' || questionId === 'q10';
        return (
            <div style={cardStyle}>
                <div style={headerStyle}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontSize: '1.25rem' }}>💬</span>
                        <span style={{ fontWeight: '700', fontSize: '1rem', color: '#f8fafc' }}>
                            {isLstm ? 'LSTM' : 'SimpleRNN'} — IMDB Model Accuracy &amp; Model Loss (3 Epochs)
                        </span>
                    </div>
                    <Badge text={isLstm ? 'LSTM(32) • Sigmoid' : 'SimpleRNN(32) • Sigmoid'} />
                </div>

                <DualPlot
                    title1="Model Accuracy"
                    title2="Model Loss"
                    xLabels={['1', '2', '3']}
                    yTicks1={['0.70', '0.78', '0.86', '0.94']}
                    yTicks2={['0.18', '0.32', '0.46', '0.60']}
                    train1={isLstm ? [138, 72, 42] : [148, 86, 56]}
                    val1={isLstm ? [102, 78, 70] : [115, 96, 92]}
                    train2={isLstm ? [62, 122, 152] : [52, 108, 138]}
                    val2={isLstm ? [98, 118, 126] : [88, 104, 112]}
                />
            </div>
        );
    }

    // Q11: Autoencoder MNIST
    if (plotType === 'autoencoder_mnist' || questionId === 'q11') {
        const digits = [7, 2, 1, 0, 4];
        return (
            <div style={cardStyle}>
                <div style={headerStyle}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontSize: '1.25rem' }}>🗜️</span>
                        <span style={{ fontWeight: '700', fontSize: '1rem', color: '#f8fafc' }}>
                            Autoencoder Reconstruction &amp; Loss Curve (10 Epochs)
                        </span>
                    </div>
                    <Badge text="Encoded Shape: (10000, 32)" color="#60a5fa" bg="rgba(59,130,246,0.15)" border="rgba(59,130,246,0.3)" />
                </div>

                {/* Original vs Decoded */}
                <div style={{ marginBottom: '1.25rem' }}>
                    <div style={{ fontSize: '0.82rem', fontWeight: '700', color: '#94a3b8', marginBottom: '0.6rem' }}>
                        Original vs Decoded MNIST Digits (784 → 32 → 784)
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(60px, 1fr))', gap: '0.5rem' }}>
                        {digits.map((d, idx) => (
                            <div key={`orig-${idx}`} style={{ background: '#090d16', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', padding: '0.45rem', textAlign: 'center' }}>
                                <div style={{ fontSize: '0.68rem', color: '#94a3b8' }}>Original</div>
                                <div style={{ fontFamily: 'Georgia, serif', fontSize: '1.5rem', fontWeight: 'bold', color: '#ffffff', padding: '0.2rem 0' }}>{d}</div>
                            </div>
                        ))}
                        {digits.map((d, idx) => (
                            <div key={`dec-${idx}`} style={{ background: '#090d16', border: '1px solid rgba(99,102,241,0.22)', borderRadius: '8px', padding: '0.45rem', textAlign: 'center' }}>
                                <div style={{ fontSize: '0.68rem', color: '#a5b4fc' }}>Decoded</div>
                                <div style={{ fontFamily: 'Georgia, serif', fontSize: '1.5rem', fontWeight: 'bold', color: '#cbd5e1', filter: 'blur(0.45px)', padding: '0.2rem 0' }}>{d}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Autoencoder Loss Plot */}
                <div style={{ background: '#090d16', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                    <div style={{ textAlign: 'center', fontWeight: 'bold', fontSize: '0.92rem', color: '#f8fafc', marginBottom: '0.5rem' }}>
                        Autoencoder Loss (MSE)
                    </div>
                    <svg viewBox="0 0 540 220" style={{ width: '100%', maxWidth: '540px', display: 'block', margin: '0 auto' }}>
                        <rect x="55" y="20" width="445" height="160" fill="rgba(255,255,255,0.015)" stroke="rgba(255,255,255,0.06)" />
                        <line x1="55" y1="180" x2="500" y2="180" stroke="#64748b" strokeWidth="1.5" />
                        <line x1="55" y1="20" x2="55" y2="180" stroke="#64748b" strokeWidth="1.5" />

                        {[0, 2, 4, 6, 8, 10].map((ep, idx) => (
                            <text key={ep} x={55 + idx * 89} y="196" fill="#94a3b8" fontSize="10" textAnchor="middle">{ep}</text>
                        ))}
                        <text x="278" y="214" fill="#cbd5e1" fontSize="11" fontWeight="600" textAnchor="middle">Epochs</text>

                        <text x="46" y="182" fill="#94a3b8" fontSize="10" textAnchor="end">0.01</text>
                        <text x="46" y="102" fill="#94a3b8" fontSize="10" textAnchor="end">0.04</text>
                        <text x="46" y="26" fill="#94a3b8" fontSize="10" textAnchor="end">0.07</text>
                        <text x="16" y="100" fill="#cbd5e1" fontSize="11" fontWeight="600" textAnchor="middle" transform="rotate(-90 16 100)">Loss</text>

                        <polyline fill="none" stroke="#3b82f6" strokeWidth="2.5" points="55,34 100,88 145,118 190,136 235,148 280,155 325,160 370,164 415,167 500,170" />
                        <polyline fill="none" stroke="#f97316" strokeWidth="2.5" strokeDasharray="4,2" points="55,44 100,92 145,121 190,138 235,149 280,156 325,161 370,165 415,168 500,171" />

                        <rect x="355" y="30" width="132" height="44" rx="5" fill="rgba(15, 23, 42, 0.9)" stroke="rgba(255,255,255,0.15)" />
                        <line x1="364" y1="45" x2="384" y2="45" stroke="#3b82f6" strokeWidth="2.5" />
                        <text x="390" y="48" fill="#e2e8f0" fontSize="10">Training Loss</text>
                        <line x1="364" y1="62" x2="384" y2="62" stroke="#f97316" strokeWidth="2.5" strokeDasharray="3,2" />
                        <text x="390" y="65" fill="#e2e8f0" fontSize="10">Validation Loss</text>
                    </svg>
                </div>
            </div>
        );
    }

    // Q12: Activation Functions 2x2 Subplots
    if (plotType === 'activation_functions' || questionId === 'q12') {
        const xs = [];
        for (let i = 0; i <= 50; i++) {
            xs.push(-5 + (i * 10) / 50);
        }

        const toPlot = (vals, minY, maxY) =>
            vals.map((val, idx) => {
                const px = 45 + (idx * 245) / (vals.length - 1);
                const py = 175 - ((val - minY) / (maxY - minY)) * 145;
                return `${px.toFixed(1)},${py.toFixed(1)}`;
            }).join(' ');

        const reluPts = toPlot(xs.map(x => Math.max(0, x)), 0, 5);
        const tanhPts = toPlot(xs.map(x => Math.tanh(x)), -1, 1);
        const sigmoidPts = toPlot(xs.map(x => 1 / (1 + Math.exp(-x))), 0, 1);
        const exps = xs.map(x => Math.exp(x - 5));
        const sumExp = exps.reduce((a, b) => a + b, 0);
        const softmaxPts = toPlot(exps.map(v => v / sumExp), 0, Math.max(...exps.map(v => v / sumExp)));

        const panels = [
            { title: 'ReLU Activation', pts: reluPts, color: '#3b82f6', yMin: '0', yMax: '5' },
            { title: 'Tanh Activation', pts: tanhPts, color: '#10b981', yMin: '-1', yMax: '1' },
            { title: 'Sigmoid Activation', pts: sigmoidPts, color: '#f59e0b', yMin: '0', yMax: '1' },
            { title: 'Softmax Activation', pts: softmaxPts, color: '#ec4899', yMin: '0.0', yMax: '0.18' }
        ];

        return (
            <div style={cardStyle}>
                <div style={headerStyle}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontSize: '1.25rem' }}>📐</span>
                        <span style={{ fontWeight: '700', fontSize: '1rem', color: '#f8fafc' }}>
                            Activation Functions Plot (2 × 2 Grid over x ∈ [-5, 5])
                        </span>
                    </div>
                    <Badge text="ReLU • Tanh • Sigmoid • Softmax" />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
                    {panels.map((p) => (
                        <div key={p.title} style={{ background: '#090d16', padding: '0.9rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>
                            <div style={{ textAlign: 'center', fontWeight: 'bold', fontSize: '0.9rem', color: p.color, marginBottom: '0.4rem' }}>
                                {p.title}
                            </div>
                            <svg viewBox="0 0 310 205" style={{ width: '100%', height: 'auto', display: 'block' }}>
                                <rect x="45" y="30" width="245" height="145" fill="rgba(255,255,255,0.015)" stroke="rgba(255,255,255,0.06)" />
                                <line x1="45" y1="175" x2="290" y2="175" stroke="#64748b" strokeWidth="1.4" />
                                <line x1="45" y1="30" x2="45" y2="175" stroke="#64748b" strokeWidth="1.4" />
                                <line x1="167.5" y1="30" x2="167.5" y2="175" stroke="rgba(255,255,255,0.08)" strokeDasharray="3,3" />
                                <text x="45" y="191" fill="#94a3b8" fontSize="9.5" textAnchor="middle">-5</text>
                                <text x="167.5" y="191" fill="#94a3b8" fontSize="9.5" textAnchor="middle">0</text>
                                <text x="290" y="191" fill="#94a3b8" fontSize="9.5" textAnchor="middle">5</text>
                                <text x="38" y="177" fill="#94a3b8" fontSize="9.5" textAnchor="end">{p.yMin}</text>
                                <text x="38" y="34" fill="#94a3b8" fontSize="9.5" textAnchor="end">{p.yMax}</text>
                                <polyline fill="none" stroke={p.color} strokeWidth="2.5" points={p.pts} />
                            </svg>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    return null;
}
