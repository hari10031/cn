'use client';

import { useState, useEffect, useRef } from 'react';
import styles from './page.module.css';
import { questionsData } from '../data/questions';
import { answersData } from '../data/answers';
import MatplotlibPlot from '../components/MatplotlibPlot';

const LOG_MESSAGES = [
    { p: 0, text: "[SYS_INIT] Initializing system security audit shell..." },
    { p: 5, text: "[SYS_INIT] Establishing secure socket on virtual node 127.0.0.19..." },
    { p: 10, text: "[WARN] Directory protection triggers bypassed..." },
    { p: 15, text: "[INFO] Launching decryption brute-force simulation..." },
    { p: 22, text: "[INFO] SHA-256 decryption key rotation in progress..." },
    { p: 30, text: "[ALERT] Intrusion signature detected by host firewall..." },
    { p: 38, text: "[WARN] Port scanning response delayed. Forcing parallel channels..." },
    { p: 45, text: "[INFO] Checking user credentials against system registry..." },
    { p: 52, text: "[ERROR] Decryption mismatch detected in passcode buffer block 2..." },
    { p: 60, text: "[INFO] Forcing override sequence command stream..." },
    { p: 68, text: "[CRITICAL] TRAP SIG: 'CHADUVUKONDI FIRST U' ENCOUNTERED" },
    { p: 76, text: "[ALERT] Running payload dump of localized memory..." },
    { p: 84, text: "[CRITICAL] MEME DETECTED. PREVENTING FURTHER SITE ACCESS" },
    { p: 92, text: "[FATAL] DECRYPTION FAILED. SYSTEM SECURITY TAMPER INHIBITOR ARMED" },
    { p: 100, text: "[FATAL] ACCESS DENIED. INTRUDER BLOCK INITIATED" }
];

const TONE_CLASS_MAP = {
    blue: styles.toneBlue,
    emerald: styles.toneEmerald,
    amber: styles.toneAmber,
    purple: styles.tonePurple,
    rose: styles.toneRose
};

function MatrixRain({ color = '#10b981', opacity = 0.12 }) {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');

        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        const handleResize = () => {
            if (canvas) {
                width = canvas.width = window.innerWidth;
                height = canvas.height = window.innerHeight;
            }
        };
        window.addEventListener('resize', handleResize);

        const alphabet = "0101010101ABCDEFGHIJKLMNOPQRSTUVWXYZ🤖💻🔥⚠️🚫👾";
        const fontSize = 14;
        const columns = Math.floor(width / fontSize);
        const rainDrops = Array(columns).fill(1);

        const draw = () => {
            ctx.fillStyle = color === '#10b981' ? 'rgba(7, 10, 18, 0.08)' : 'rgba(10, 2, 2, 0.08)';
            ctx.fillRect(0, 0, width, height);

            ctx.fillStyle = color;
            ctx.font = fontSize + 'px monospace';

            for (let i = 0; i < rainDrops.length; i++) {
                const text = alphabet.charAt(Math.floor(Math.random() * alphabet.length));
                ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);

                if (rainDrops[i] * fontSize > height && Math.random() > 0.975) {
                    rainDrops[i] = 0;
                }
                rainDrops[i]++;
            }
        };

        const interval = setInterval(draw, 33);
        return () => {
            clearInterval(interval);
            window.removeEventListener('resize', handleResize);
        };
    }, [color]);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                opacity: opacity,
                pointerEvents: 'none',
                zIndex: 1
            }}
        />
    );
}

export default function Home() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [passcode, setPasscode] = useState('');
    const [isVerifying, setIsVerifying] = useState(false);
    const [showTryAgain, setShowTryAgain] = useState(false);
    const [lockMessage, setLockMessage] = useState('');
    const [lockStatusClass, setLockStatusClass] = useState('');
    const [progressPercent, setProgressPercent] = useState(0);

    const [selectedQuestionId, setSelectedQuestionId] = useState('q1');
    const [copied, setCopied] = useState('');
    const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const handlePasscodeSubmit = (e) => {
        e.preventDefault();
        if (isVerifying) return;

        if (passcode === '2203') {
            setIsAuthenticated(true);
            setLockMessage('');
            setLockStatusClass('');
            setShowTryAgain(false);
        } else {
            setIsVerifying(true);
            setShowTryAgain(false);
            setPasscode('');
            setProgressPercent(0);

            const interval = setInterval(() => {
                setProgressPercent(prev => {
                    if (prev >= 100) {
                        clearInterval(interval);
                        return 100;
                    }
                    return prev + 1;
                });
            }, 50);

            setLockMessage('🔄 Unlocking the content...');
            setLockStatusClass(styles.lockStatusUnlocking);

            setTimeout(() => {
                setLockMessage('⏳ Hold On...');
                setLockStatusClass(styles.lockStatusHold);
            }, 1200);

            setTimeout(() => {
                setLockMessage('🤔 Wait a Minute...');
                setLockStatusClass(styles.lockStatusWait);
            }, 2400);

            setTimeout(() => {
                setLockMessage('📖 chaduvukora First U endira ee panulu');
                setLockStatusClass(styles.lockStatusMeme);
            }, 3600);

            setTimeout(() => {
                setLockMessage('❌ Wrong Password Contact Owner');
                setLockStatusClass(styles.lockStatusError);
                setIsVerifying(false);
                setShowTryAgain(true);
            }, 5000);
        }
    };

    const handleQuestionSelect = (qId) => {
        setSelectedQuestionId(qId);
        setCopied('');
        setIsSidebarOpen(false);
    };

    const copyToClipboard = async (text, label) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(label);
            setTimeout(() => setCopied(''), 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    };

    const toNotebookSource = (text) =>
        text.split('\n').map((line, idx, arr) =>
            idx === arr.length - 1 ? line : line + '\n'
        );

    const downloadNotebook = (question, answer) => {
        const pkgList = answer.packages?.join(' ') || '';
        const pipCmd = answer.pipInstall || `pip install ${pkgList}`;
        const stepsMarkdown = (answer.jupyterSteps || [])
            .map((step, i) => `${i + 1}. ${step}`)
            .join('\n');

        const introMd = [
            `# ${question.fullName}`,
            '',
            `**Aim:** ${answer.aim || question.description}`,
            '',
            `### Required Python Modules`,
            `\`${pipCmd}\``,
            '',
            `### Jupyter Notebook Execution Instructions`,
            stepsMarkdown
        ].join('\n');

        const installCode = [
            `# Run this cell once to install required modules in Jupyter Notebook / Colab`,
            `%pip install ${pkgList}`
        ].join('\n');

        const outroMd = [
            `### Expected Output`,
            '```text',
            answer.output || '',
            '```',
            '',
            answer.result ? `**Result:** ${answer.result}` : ''
        ].join('\n');

        const notebookData = {
            cells: [
                {
                    cell_type: "markdown",
                    metadata: {},
                    source: toNotebookSource(introMd)
                },
                {
                    cell_type: "code",
                    execution_count: null,
                    metadata: {},
                    outputs: [],
                    source: toNotebookSource(installCode)
                },
                {
                    cell_type: "code",
                    execution_count: null,
                    metadata: {},
                    outputs: [],
                    source: toNotebookSource(answer.code)
                },
                {
                    cell_type: "markdown",
                    metadata: {},
                    source: toNotebookSource(outroMd)
                }
            ],
            metadata: {
                kernelspec: {
                    display_name: "Python 3",
                    language: "python",
                    name: "python3"
                },
                language_info: {
                    name: "python"
                }
            },
            nbformat: 4,
            nbformat_minor: 2
        };

        const notebookName = answer.filename.endsWith('.ipynb')
            ? answer.filename
            : answer.filename.replace(/\.py$/, '.ipynb');
        const element = document.createElement("a");
        const file = new Blob([JSON.stringify(notebookData, null, 2)], { type: 'application/x-ipynb+json;charset=utf-8' });
        element.href = URL.createObjectURL(file);
        element.download = notebookName;
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
    };

    const downloadPythonFile = (codeText, filename) => {
        const pyName = filename.replace(/\.ipynb$/, '.py');
        const element = document.createElement("a");
        const file = new Blob([codeText], { type: 'text/x-python;charset=utf-8' });
        element.href = URL.createObjectURL(file);
        element.download = pyName;
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
    };

    const handlePrintAll = () => {
        if (isGeneratingPdf) return;
        setIsGeneratingPdf(true);

        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js';

        script.onload = () => {
            const opt = {
                margin: [10, 10, 10, 10],
                filename: 'Deep_Learning_External_12_Questions.pdf',
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: { scale: 2, useCORS: true, logging: false },
                jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
            };

            const element = document.createElement('div');

            const escapeHtml = (text) => {
                if (!text) return '';
                return text
                    .replace(/&/g, "&amp;")
                    .replace(/</g, "&lt;")
                    .replace(/>/g, "&gt;")
                    .replace(/"/g, "&quot;")
                    .replace(/'/g, "&#039;");
            };

            let htmlContent = `
                <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 6px; color: #000000; background-color: #ffffff; line-height: 1.4; font-size: 11px;">
                    <div style="text-align: center; margin-bottom: 20px; border-bottom: 2px solid #000000; padding-bottom: 10px;">
                        <h1 style="margin: 0; color: #000000; font-size: 19px; font-weight: bold;">Deep Learning External Questions</h1>
                        <h2 style="margin: 4px 0 0 0; color: #1e293b; font-size: 14px; font-weight: bold;">Question-Wise Manual — Q1 to Q12</h2>
                        <div style="margin: 3px 0 0 0; color: #475569; font-size: 10px; font-weight: 500;">Perceptron | ANN | CNN | LeNet | RNN | LSTM | Autoencoder | Activation Functions</div>
                    </div>
            `;

            questionsData.forEach((q) => {
                const answer = answersData[q.id];
                htmlContent += `
                    <div style="margin-bottom: 22px; page-break-inside: avoid;">
                        <div style="font-size: 13px; color: #0f172a; border-bottom: 1.5px solid #0f172a; padding-bottom: 4px; margin-bottom: 6px; font-weight: bold;">
                            ${escapeHtml(q.fullName)}
                        </div>
                        <div style="font-size: 10px; color: #334155; margin-bottom: 8px; background-color: #f1f5f9; padding: 6px 10px; border-left: 3px solid #3b82f6; border-radius: 2px;">
                            <strong>Aim:</strong> ${escapeHtml(answer?.aim || q.description)}
                        </div>
                `;

                if (answer) {
                    if (answer.pipInstall) {
                        htmlContent += `
                            <div style="font-size: 9px; text-transform: uppercase; color: #9a3412; margin-top: 6px; margin-bottom: 3px; font-weight: bold;">
                                Jupyter Notebook Setup &amp; Modules
                            </div>
                            <pre style="background-color: #fff7ed; color: #9a3412; border: 1px solid #fdba74; border-radius: 4px; padding: 6px 8px; font-family: monospace; font-size: 9px; margin: 0 0 6px 0;">${escapeHtml(answer.pipInstall)}</pre>
                        `;
                    }
                    if (answer.jupyterSteps?.length) {
                        htmlContent += `
                            <ol style="margin: 0 0 8px 16px; padding: 0; font-size: 9px; color: #334155;">
                                ${answer.jupyterSteps.map(s => `<li>${escapeHtml(s)}</li>`).join('')}
                            </ol>
                        `;
                    }
                    htmlContent += `
                        <div style="font-size: 9px; text-transform: uppercase; color: #475569; margin-top: 6px; margin-bottom: 3px; font-weight: bold;">
                            Python Source Code (${escapeHtml(answer.filename)})
                        </div>
                        <pre style="background-color: #f8fafc; color: #0f172a; border: 1px solid #cbd5e1; border-radius: 4px; padding: 8px; font-family: monospace; font-size: 9px; white-space: pre-wrap; word-wrap: break-word; margin: 0 0 8px 0; line-height: 1.3;">${escapeHtml(answer.code)}</pre>

                        <div style="font-size: 9px; text-transform: uppercase; color: #475569; margin-top: 6px; margin-bottom: 3px; font-weight: bold;">
                            Expected Output
                        </div>
                        <pre style="background-color: #0f172a; color: #10b981; border: 1px solid #1e293b; border-radius: 4px; padding: 8px; font-family: monospace; font-size: 9px; white-space: pre-wrap; word-wrap: break-word; margin: 0 0 8px 0; line-height: 1.3;">${escapeHtml(answer.output)}</pre>
                    `;

                    if (answer.result) {
                        htmlContent += `
                            <div style="font-size: 10px; color: #065f46; background: #ecfdf5; border: 1px solid #a7f3d0; padding: 5px 8px; border-radius: 4px;">
                                <strong>Result:</strong> ${escapeHtml(answer.result)}
                            </div>
                        `;
                    }
                }

                htmlContent += `</div>`;
            });

            htmlContent += `</div>`;
            element.innerHTML = htmlContent;

            window.html2pdf().from(element).set(opt).save().then(() => {
                setIsGeneratingPdf(false);
                document.body.removeChild(script);
            }).catch(err => {
                console.error("PDF generation error:", err);
                setIsGeneratingPdf(false);
                document.body.removeChild(script);
            });
        };

        script.onerror = () => {
            console.error("Failed to load html2pdf script from CDN");
            setIsGeneratingPdf(false);
            alert("Failed to load PDF library. Please check your internet connection.");
        };

        document.body.appendChild(script);
    };

    const currentIndex = questionsData.findIndex(q => q.id === selectedQuestionId);
    const currentQuestion = currentIndex >= 0 ? questionsData[currentIndex] : questionsData[0];
    const answerEntry = answersData[currentQuestion.id] || answersData['q1'];

    const goToPrev = () => {
        if (currentIndex > 0) {
            handleQuestionSelect(questionsData[currentIndex - 1].id);
        }
    };

    const goToNext = () => {
        if (currentIndex < questionsData.length - 1) {
            handleQuestionSelect(questionsData[currentIndex + 1].id);
        }
    };

    // Passcode Lock Screen Takeover Layout
    if (!isAuthenticated) {
        if (isVerifying) {
            return (
                <div className={styles.hackerTakeoverScreen}>
                    <MatrixRain color="#10b981" opacity={0.12} />
                    <div className={styles.scannerGlow}></div>
                    <div className={styles.terminalWindow}>
                        <div className={styles.terminalHeader}>
                            <span className={styles.dot} style={{ backgroundColor: '#ef4444' }}></span>
                            <span className={styles.dot} style={{ backgroundColor: '#fbbf24' }}></span>
                            <span className={styles.dot} style={{ backgroundColor: '#10b981' }}></span>
                            <span className={styles.terminalTitle}>SECURE_PORTAL_SCANNER.exe</span>
                        </div>
                        <div className={styles.terminalBody}>
                            <div className={styles.scanLine}></div>
                            <div className={`${styles.glitchTakeoverText} ${lockStatusClass}`} data-text={lockMessage}>
                                {lockMessage}
                            </div>
                            <div className={styles.progressContainer}>
                                <div
                                    className={styles.progressBar}
                                    style={{ width: `${progressPercent}%` }}
                                />
                                <div className={styles.progressText}>
                                    SCANNING_HASH_STREAM... {progressPercent}%
                                </div>
                            </div>
                            <div className={styles.terminalLogs}>
                                {LOG_MESSAGES.filter(log => progressPercent >= log.p).map((log, index) => (
                                    <div
                                        key={index}
                                        style={{
                                            color: log.text.includes('FATAL') || log.text.includes('CRITICAL')
                                                ? '#ef4444'
                                                : log.text.includes('WARN') || log.text.includes('ALERT')
                                                    ? '#fbbf24'
                                                    : '#10b981'
                                        }}
                                    >
                                        {log.text}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            );
        }

        if (showTryAgain) {
            return (
                <div className={styles.accessDeniedTakeoverScreen}>
                    <MatrixRain color="#ef4444" opacity={0.12} />
                    <div className={styles.scannerGlowRed}></div>
                    <div className={styles.terminalWindowRed}>
                        <div className={styles.terminalHeaderRed}>
                            <span className={styles.dotRed} style={{ backgroundColor: '#ef4444' }}></span>
                            <span className={styles.dotRed} style={{ backgroundColor: '#fbbf24' }}></span>
                            <span className={styles.dotRed} style={{ backgroundColor: '#10b981' }}></span>
                            <span className={styles.terminalTitleRed}>ACCESS_DENIED.err</span>
                        </div>
                        <div className={styles.terminalBody}>
                            <div className={styles.scanLineRed}></div>
                            <div className={styles.vibratingIcon}>🚫</div>
                            <h2 className={styles.glitchTakeoverTextRed} data-text="SYSTEM LOCKOUT">
                                SYSTEM LOCKOUT
                            </h2>
                            <p
                                className={`${styles.lockStatusMessage} ${styles.lockStatusError}`}
                                data-text={lockMessage}
                                style={{ width: '100%', maxWidth: '550px', margin: '1.25rem auto' }}
                            >
                                {lockMessage}
                            </p>

                            <div className={styles.terminalLogsRed}>
                                <div>[SYS_FATAL] INVALID AUTHORIZATION CODE RECEIVED.</div>
                                <div>[SYS_FATAL] SHIELD PROTECTION LOGGED THREAT SIGNATURE: &quot;INTRUDER&quot;.</div>
                                <div>[SYS_FATAL] TARGET IP RECORDED &amp; BACKUP SECURITY SCHEMAS EXECUTED.</div>
                                <div style={{ color: '#ef4444', fontWeight: 'bold' }}>[SYS_FATAL] ACCESS REVOKED. CONTACT SYSTEM OWNER IMMEDIATELY.</div>
                            </div>

                            <button
                                onClick={() => {
                                    setShowTryAgain(false);
                                    setLockMessage('');
                                    setLockStatusClass('');
                                    setPasscode('');
                                }}
                                className={styles.lockButtonRed}
                            >
                                🔄 Try Again
                            </button>
                        </div>
                    </div>
                </div>
            );
        }

        return (
            <div className={styles.container}>
                <div className={styles.backgroundDecoration}>
                    <div className={`${styles.circle} ${styles.circle1}`}></div>
                    <div className={`${styles.circle} ${styles.circle2}`}></div>
                </div>

                <div className={styles.lockScreen}>
                    <div className={styles.lockCard}>
                        <div className={styles.lockIcon}>🧠</div>
                        <h2 className={styles.lockTitle}>Deep Learning Portal</h2>
                        <p style={{ color: '#818cf8', fontWeight: '600', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                            12 External Questions • Question-Wise
                        </p>
                        <p className={styles.lockSubtitle}>Enter security passcode to continue</p>

                        <form onSubmit={handlePasscodeSubmit} className={styles.lockForm}>
                            <input
                                type="password"
                                value={passcode}
                                onChange={(e) => setPasscode(e.target.value)}
                                placeholder="••••"
                                className={styles.lockInput}
                                autoFocus
                            />
                            <button type="submit" className={styles.lockButton}>
                                Unlock Portal
                            </button>
                        </form>
                    </div>
                </div>

                <div className={styles.blurredContent}>
                    <div className={styles.content}>
                        <header className={styles.header}>
                            <h1 className={styles.title}>Deep Learning Lab Manual Portal</h1>
                            <p className={styles.subtitle}>Curated codes, outputs, architectures, and plots for 12 questions</p>
                        </header>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <div className={styles.backgroundDecoration}>
                <div className={`${styles.circle} ${styles.circle1}`}></div>
                <div className={`${styles.circle} ${styles.circle2}`}></div>
            </div>

            <div className={styles.mainWrapper}>
                {isSidebarOpen && (
                    <div
                        className={styles.sidebarOverlay}
                        onClick={() => setIsSidebarOpen(false)}
                    />
                )}

                <aside className={`${styles.sidebar} ${isSidebarOpen ? styles.sidebarOpen : ''}`}>
                    <div className={styles.sidebarHeader}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <span className={styles.sidebarLogo}>🧠</span>
                            <div style={{ textAlign: 'left' }}>
                                <div style={{ fontSize: '0.95rem', fontWeight: '700', color: '#ffffff' }}>DL Lab Portal</div>
                                <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>12 External Questions</div>
                            </div>
                        </div>
                        <button
                            onClick={() => setIsSidebarOpen(false)}
                            className={styles.closeSidebarButton}
                            aria-label="Close navigation menu"
                        >
                            ✕
                        </button>
                    </div>

                    <div style={{ padding: '1rem 0.75rem', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                        <button
                            onClick={handlePrintAll}
                            disabled={isGeneratingPdf}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                border: 'none',
                                borderRadius: '10px',
                                background: isGeneratingPdf
                                    ? '#334155'
                                    : 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
                                color: isGeneratingPdf ? '#94a3b8' : 'white',
                                fontSize: '0.85rem',
                                fontWeight: '700',
                                cursor: isGeneratingPdf ? 'not-allowed' : 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '0.5rem',
                                boxShadow: isGeneratingPdf ? 'none' : '0 4px 12px rgba(99, 102, 241, 0.3)',
                                transition: 'all 0.2s'
                            }}
                        >
                            <span>📄</span>
                            <span>{isGeneratingPdf ? 'Generating PDF...' : 'Download All 12 Q&A (PDF)'}</span>
                        </button>
                    </div>

                    <nav className={styles.setNav}>
                        <div className={styles.navSectionTitle}>External Questions (Q1–Q12)</div>
                        {questionsData.map((q) => (
                            <button
                                key={q.id}
                                onClick={() => handleQuestionSelect(q.id)}
                                className={`${styles.setNavItem} ${selectedQuestionId === q.id ? styles.activeSet : ''}`}
                            >
                                <span className={styles.setNumber}>{q.number}</span>
                                <div className={styles.setDetails}>
                                    <div className={styles.setName}>Question {q.number}</div>
                                    <div className={styles.setDescription}>{q.shortTitle}</div>
                                </div>
                            </button>
                        ))}
                    </nav>
                </aside>

                <main className={styles.dashboard}>
                    <header className={styles.dashboardHeader}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <button
                                onClick={() => setIsSidebarOpen(true)}
                                className={styles.menuButton}
                                aria-label="Open navigation menu"
                            >
                                ☰
                            </button>
                            <div style={{ textAlign: 'left' }}>
                                <h1 className={styles.dashboardTitle}>Question {currentQuestion.number}</h1>
                                <p className={styles.dashboardSubtitle}>{currentQuestion.shortTitle}</p>
                            </div>
                        </div>

                        <div className={styles.headerActions}>
                            <div className={styles.badge}>{currentQuestion.category}</div>
                            <div className={styles.prevNextGroup}>
                                <button
                                    onClick={goToPrev}
                                    disabled={currentIndex <= 0}
                                    className={styles.navStepBtn}
                                >
                                    ← Prev
                                </button>
                                <button
                                    onClick={goToNext}
                                    disabled={currentIndex >= questionsData.length - 1}
                                    className={styles.navStepBtn}
                                >
                                    Next →
                                </button>
                            </div>
                        </div>
                    </header>

                    {/* Quick Question Jump Pills */}
                    <div className={styles.tabsContainer}>
                        {questionsData.map((q) => (
                            <button
                                key={q.id}
                                onClick={() => handleQuestionSelect(q.id)}
                                className={`${styles.tabItem} ${selectedQuestionId === q.id ? styles.activeTab : ''}`}
                                title={q.fullName}
                            >
                                Q{q.number}
                            </button>
                        ))}
                    </div>

                    <div className={styles.detailsContainer}>
                        <div className={styles.questionCard}>
                            <h3 className={styles.partHeader}>{currentQuestion.fullName}</h3>
                            <p className={styles.partDescription}>{currentQuestion.description}</p>

                            {answerEntry.aim && (
                                <div className={styles.aimBox}>
                                    <span className={styles.aimLabel}>Aim:</span>
                                    {answerEntry.aim}
                                </div>
                            )}

                            {answerEntry.note && (
                                <div className={styles.noteBox}>
                                    <strong>Note:</strong> {answerEntry.note}
                                </div>
                            )}

                            {/* Jupyter Notebook Execution Instructions */}
                            {answerEntry.jupyterSteps && (
                                <div className={styles.jupyterBox}>
                                    <div className={styles.jupyterHeader}>
                                        <span className={styles.jupyterTitle}>📓 Jupyter Notebook Execution Instructions</span>
                                        {answerEntry.packages && (
                                            <div className={styles.pkgPills}>
                                                {answerEntry.packages.map((pkg) => (
                                                    <span key={pkg} className={styles.pkgPill}>{pkg}</span>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    {answerEntry.pipInstall && (
                                        <div className={styles.pipCommandBar}>
                                            <code className={styles.pipCommandText}>{answerEntry.pipInstall}</code>
                                            <button
                                                onClick={() => copyToClipboard(answerEntry.pipInstall, 'pip')}
                                                className={`${styles.copyButton} ${styles.smallCopyButton} ${copied === 'pip' ? styles.copied : ''}`}
                                            >
                                                {copied === 'pip' ? 'Copied!' : 'Copy pip'}
                                            </button>
                                        </div>
                                    )}

                                    <ol className={styles.stepsList}>
                                        {answerEntry.jupyterSteps.map((step, sIdx) => (
                                            <li key={sIdx}>{step}</li>
                                        ))}
                                    </ol>
                                </div>
                            )}

                            {/* Source Code Section */}
                            <div className={styles.implementationHeader}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <span style={{ fontSize: '1.2rem' }}>🐍</span>
                                    <span style={{ fontWeight: '700', fontSize: '1rem', color: '#cbd5e1' }}>
                                        Python Implementation
                                    </span>
                                </div>
                                <div style={{ fontSize: '0.8rem', color: '#818cf8', fontWeight: '600' }}>
                                    Python 3 • {answerEntry.filename}
                                </div>
                            </div>

                            <div className={styles.codeContainer}>
                                <div className={styles.codeHeader}>
                                    <span className={styles.fileName}>{answerEntry.filename}</span>
                                    <div className={styles.actionButtons}>
                                        <button
                                            onClick={() => copyToClipboard(answerEntry.code, 'code')}
                                            className={`${styles.copyButton} ${copied === 'code' ? styles.copied : ''}`}
                                        >
                                            {copied === 'code' ? 'Copied!' : 'Copy Code'}
                                        </button>
                                        <button
                                            onClick={() => downloadPythonFile(answerEntry.code, answerEntry.filename)}
                                            className={styles.copyButton}
                                        >
                                            Download .py
                                        </button>
                                        <button
                                            onClick={() => downloadNotebook(currentQuestion, answerEntry)}
                                            className={styles.downloadButton}
                                        >
                                            Download .ipynb
                                        </button>
                                    </div>
                                </div>
                                <pre className={styles.codeBlock}>
                                    <code>{answerEntry.code}</code>
                                </pre>
                            </div>

                            {/* Expected Output */}
                            {answerEntry.output && (
                                <div className={styles.outputContainer}>
                                    <div className={styles.outputHeader}>
                                        <span className={styles.outputTitle}>🖥️ Expected Output</span>
                                        <button
                                            onClick={() => copyToClipboard(answerEntry.output, 'output')}
                                            className={`${styles.copyButton} ${styles.smallCopyButton} ${copied === 'output' ? styles.copied : ''}`}
                                        >
                                            {copied === 'output' ? 'Copied Output!' : 'Copy Output'}
                                        </button>
                                    </div>
                                    <pre className={styles.outputBlock}>
                                        <code>{answerEntry.output}</code>
                                    </pre>
                                </div>
                            )}

                            {/* Plots & Visual Diagrams */}
                            <MatplotlibPlot questionId={currentQuestion.id} plotType={answerEntry.plotType} />

                            {/* Architecture Flow Diagram */}
                            {answerEntry.architecture && (
                                <div className={styles.sectionBox}>
                                    <div className={styles.sectionTitle}>🏗️ Model Architecture Flow</div>
                                    <div className={styles.archFlow}>
                                        {answerEntry.architecture.map((layer, idx) => (
                                            <div key={idx} style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.35rem' }}>
                                                <div className={`${styles.archNode} ${TONE_CLASS_MAP[layer.tone] || styles.toneBlue}`}>
                                                    <div className={styles.archNodeLabel}>{layer.label}</div>
                                                    <div className={styles.archNodeDetail}>{layer.detail}</div>
                                                </div>
                                                {idx < answerEntry.architecture.length - 1 && (
                                                    <div className={styles.archArrow}>↓</div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Truth Table / Hyperparameters / Comparison Table */}
                            {answerEntry.table && (
                                <div className={styles.sectionBox}>
                                    <div className={styles.sectionTitle}>📋 {answerEntry.table.title}</div>
                                    <div className={styles.dataTableWrap}>
                                        <table className={styles.dataTable}>
                                            <thead>
                                                <tr>
                                                    {answerEntry.table.headers.map((h, i) => (
                                                        <th key={i}>{h}</th>
                                                    ))}
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {answerEntry.table.rows.map((row, rIdx) => (
                                                    <tr key={rIdx}>
                                                        {row.map((cell, cIdx) => (
                                                            <td key={cIdx}>{cell}</td>
                                                        ))}
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}

                            {/* Sample IMDB Reviews */}
                            {answerEntry.sampleReviews && (
                                <div className={styles.sectionBox}>
                                    <div className={styles.sectionTitle}>🎬 Sample IMDB Reviews</div>
                                    <div className={styles.reviewsGrid}>
                                        {answerEntry.sampleReviews.map((rev, idx) => (
                                            <div key={idx} className={styles.reviewCard}>
                                                <span className={rev.isPositive ? styles.reviewBadgePos : styles.reviewBadgeNeg}>
                                                    {rev.sentiment}
                                                </span>
                                                <div className={styles.reviewText}>{rev.text}</div>
                                                <div className={styles.reviewOutput}>{rev.prediction}</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Mathematical Formulas */}
                            {answerEntry.formulas && (
                                <div className={styles.sectionBox}>
                                    <div className={styles.sectionTitle}>🧮 Mathematical Formulas</div>
                                    <div className={styles.formulasGrid}>
                                        {answerEntry.formulas.map((item, idx) => (
                                            <div key={idx} className={styles.formulaCard}>
                                                <div className={styles.formulaName}>{item.name}</div>
                                                <div className={styles.formulaExpr}>{item.formula}</div>
                                                <ul className={styles.formulaPoints}>
                                                    {item.points.map((pt, pIdx) => (
                                                        <li key={pIdx}>{pt}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Applications */}
                            {answerEntry.applications && (
                                <div className={styles.sectionBox}>
                                    <div className={styles.sectionTitle}>🚀 Applications</div>
                                    <div className={styles.appsTags}>
                                        {answerEntry.applications.map((app, idx) => (
                                            <span key={idx} className={styles.appTag}>{app}</span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Step-by-Step Explanation */}
                            {answerEntry.explanation && (
                                <div className={styles.stepsContainer}>
                                    <div className={styles.stepsTitle}>📝 Explanation</div>
                                    <ol className={styles.stepsList}>
                                        {answerEntry.explanation.map((step, sIdx) => (
                                            <li key={sIdx}>{step}</li>
                                        ))}
                                    </ol>
                                </div>
                            )}

                            {/* Result */}
                            {answerEntry.result && (
                                <div className={styles.resultBox}>
                                    <span className={styles.resultLabel}>Result:</span>
                                    {answerEntry.result}
                                </div>
                            )}
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
