'use client';

import { useState, useEffect, useRef } from 'react';
import styles from './page.module.css';
import { questionsData } from '../data/questions';
import { answersData } from '../data/answers';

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

    const [selectedSetId, setSelectedSetId] = useState('set1');
    const [activeQuestionTab, setActiveQuestionTab] = useState('q1'); // 'q1' | 'q2' | 'both'
    const [copiedKey, setCopiedKey] = useState('');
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

    const handleSetSelect = (setId) => {
        setSelectedSetId(setId);
        setCopiedKey('');
        setIsSidebarOpen(false);
    };

    const copyToClipboard = async (text, key) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopiedKey(key);
            setTimeout(() => setCopiedKey(''), 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    };

    const downloadSourceFile = (codeText, filename) => {
        const element = document.createElement('a');
        const file = new Blob([codeText], { type: 'text/plain;charset=utf-8' });
        element.href = URL.createObjectURL(file);
        element.download = filename;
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
                filename: 'DSCC_Lab_External_All_10_Sets.pdf',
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
                        <h1 style="margin: 0; color: #000000; font-size: 19px; font-weight: bold;">Distributed Systems & Cloud Computing</h1>
                        <h2 style="margin: 4px 0 0 0; color: #1e293b; font-size: 14px; font-weight: bold;">Lab External Manual — Set 1 to Set 10</h2>
                        <div style="margin: 3px 0 0 0; color: #475569; font-size: 10px; font-weight: 500;">RMI | Sockets | FTP | DNS | 2PC | MapReduce | Cassandra | Cloud MySQL | Bigtable | Node.js</div>
                    </div>
            `;

            questionsData.forEach((setItem) => {
                const setAnswers = answersData[setItem.id];
                htmlContent += `
                    <div style="margin-bottom: 22px;">
                        <div style="font-size: 14px; color: #0f172a; border-bottom: 2px solid #0f172a; padding-bottom: 4px; margin-bottom: 10px; font-weight: bold;">
                            Set ${setItem.setNumber}: ${escapeHtml(setItem.shortTitle)}
                        </div>
                `;

                ['q1', 'q2'].forEach((qKey, idx) => {
                    const qTitle = qKey === 'q1' ? setItem.q1Title : setItem.q2Title;
                    const qText = qKey === 'q1' ? setItem.q1Text : setItem.q2Text;
                    const qData = setAnswers?.[qKey];
                    if (!qData) return;

                    htmlContent += `
                        <div style="margin-bottom: 16px; page-break-inside: avoid;">
                            <div style="font-size: 12px; color: #1e293b; font-weight: bold; margin-bottom: 4px;">
                                Question ${idx + 1}: ${escapeHtml(qTitle)}
                            </div>
                            <div style="font-size: 10px; color: #334155; margin-bottom: 8px; background-color: #f1f5f9; padding: 6px 10px; border-left: 3px solid #3b82f6; border-radius: 2px;">
                                ${escapeHtml(qText)}
                            </div>
                    `;

                    qData.files.forEach((f) => {
                        htmlContent += `
                            <div style="font-size: 9px; color: #475569; margin-top: 6px; margin-bottom: 3px; font-weight: bold;">
                                ${escapeHtml(f.filename)} (${escapeHtml(f.language)})
                            </div>
                            <pre style="background-color: #f8fafc; color: #0f172a; border: 1px solid #cbd5e1; border-radius: 4px; padding: 8px; font-family: monospace; font-size: 9px; white-space: pre-wrap; word-wrap: break-word; margin: 0 0 8px 0; line-height: 1.3;">${escapeHtml(f.code)}</pre>
                        `;
                    });

                    if (qData.output) {
                        htmlContent += `
                            <div style="font-size: 9px; text-transform: uppercase; color: #475569; margin-top: 6px; margin-bottom: 3px; font-weight: bold;">
                                Expected Output
                            </div>
                            <pre style="background-color: #0f172a; color: #10b981; border: 1px solid #1e293b; border-radius: 4px; padding: 8px; font-family: monospace; font-size: 9px; white-space: pre-wrap; word-wrap: break-word; margin: 0 0 10px 0; line-height: 1.3;">${escapeHtml(qData.output)}</pre>
                        `;
                    }

                    htmlContent += `</div>`;
                });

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

    const currentSetIndex = questionsData.findIndex(s => s.id === selectedSetId);
    const currentSet = currentSetIndex >= 0 ? questionsData[currentSetIndex] : questionsData[0];
    const currentSetAnswers = answersData[currentSet.id];

    const goToPrevSet = () => {
        if (currentSetIndex > 0) {
            handleSetSelect(questionsData[currentSetIndex - 1].id);
        }
    };

    const goToNextSet = () => {
        if (currentSetIndex < questionsData.length - 1) {
            handleSetSelect(questionsData[currentSetIndex + 1].id);
        }
    };

    const renderQuestionCard = (qKey) => {
        const isQ1 = qKey === 'q1';
        const qNumber = isQ1 ? 1 : 2;
        const qTitle = isQ1 ? currentSet.q1Title : currentSet.q2Title;
        const qTech = isQ1 ? currentSet.q1Tech : currentSet.q2Tech;
        const qText = isQ1 ? currentSet.q1Text : currentSet.q2Text;
        const qData = currentSetAnswers?.[qKey];

        if (!qData) return null;

        return (
            <div key={`${currentSet.id}-${qKey}`} className={styles.questionCard} style={{ marginBottom: activeQuestionTab === 'both' ? '1.5rem' : 0 }}>
                <div className={styles.questionMetaRow}>
                    <span className={styles.questionNumBadge}>Set {currentSet.setNumber} • Question {qNumber}</span>
                    <span className={styles.techBadge}>{qTech}</span>
                </div>

                <h3 className={styles.partHeader}>{qTitle}</h3>
                <p className={styles.partDescription}>{qText}</p>

                {qData.aim && (
                    <div className={styles.aimBox}>
                        <span className={styles.aimLabel}>Aim:</span>
                        {qData.aim}
                    </div>
                )}

                <div className={styles.implementationHeader}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontSize: '1.15rem' }}>💻</span>
                        <span style={{ fontWeight: '700', fontSize: '0.95rem', color: '#cbd5e1' }}>
                            Implementation ({qData.files.length} {qData.files.length === 1 ? 'File' : 'Files'})
                        </span>
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#818cf8', fontWeight: '600' }}>
                        {qTech}
                    </div>
                </div>

                {qData.files.map((file, idx) => {
                    const fileCopyKey = `${currentSet.id}-${qKey}-file-${idx}`;
                    return (
                        <div key={fileCopyKey} className={styles.codeContainer}>
                            <div className={styles.codeHeader}>
                                <div className={styles.fileMeta}>
                                    <span className={styles.fileName}>{file.filename}</span>
                                    <span className={styles.langTag}>{file.language}</span>
                                </div>
                                <div className={styles.actionButtons}>
                                    <button
                                        onClick={() => copyToClipboard(file.code, fileCopyKey)}
                                        className={`${styles.copyButton} ${copiedKey === fileCopyKey ? styles.copied : ''}`}
                                    >
                                        {copiedKey === fileCopyKey ? 'Copied!' : 'Copy Code'}
                                    </button>
                                    <button
                                        onClick={() => downloadSourceFile(file.code, file.filename)}
                                        className={styles.downloadButton}
                                    >
                                        Download
                                    </button>
                                </div>
                            </div>
                            <pre className={styles.codeBlock}>
                                <code>{file.code}</code>
                            </pre>
                        </div>
                    );
                })}

                {qData.steps && qData.steps.length > 0 && (
                    <div className={styles.stepsContainer}>
                        <div className={styles.stepsTitle}>⚙️ Execution & Deployment Steps</div>
                        <ol className={styles.stepsList}>
                            {qData.steps.map((step, sIdx) => (
                                <li key={sIdx}>{step}</li>
                            ))}
                        </ol>
                    </div>
                )}

                {qData.output && (
                    <div className={styles.outputContainer}>
                        <div className={styles.outputHeader}>
                            <span className={styles.outputTitle}>🖥️ Expected Output</span>
                            <button
                                onClick={() => copyToClipboard(qData.output, `${currentSet.id}-${qKey}-output`)}
                                className={`${styles.copyButton} ${styles.smallCopyButton} ${copiedKey === `${currentSet.id}-${qKey}-output` ? styles.copied : ''}`}
                            >
                                {copiedKey === `${currentSet.id}-${qKey}-output` ? 'Copied Output!' : 'Copy Output'}
                            </button>
                        </div>
                        <pre className={styles.outputBlock}>
                            <code>{qData.output}</code>
                        </pre>
                    </div>
                )}

                {qData.result && (
                    <div className={styles.resultBox}>
                        <span className={styles.resultLabel}>Result:</span>
                        {qData.result}
                    </div>
                )}
            </div>
        );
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
                        <div className={styles.lockIcon}>☁️</div>
                        <h2 className={styles.lockTitle}>DSCC Lab Portal</h2>
                        <p style={{ color: '#818cf8', fontWeight: '600', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                            Distributed Systems &amp; Cloud Computing
                        </p>
                        <p className={styles.lockSubtitle}>Enter security passcode to access Sets 1–10</p>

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
                            <h1 className={styles.title}>DSCC Lab Manual Portal</h1>
                            <p className={styles.subtitle}>Curated codes, execution steps, and outputs for Sets 1–10</p>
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
                            <span className={styles.sidebarLogo}>☁️</span>
                            <div style={{ textAlign: 'left' }}>
                                <div style={{ fontSize: '0.95rem', fontWeight: '700', color: '#ffffff' }}>DSCC Lab Portal</div>
                                <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>10 Sets • 20 Experiments</div>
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
                            <span>{isGeneratingPdf ? 'Generating PDF...' : 'Download All 10 Sets (PDF)'}</span>
                        </button>
                    </div>

                    <nav className={styles.setNav}>
                        <div className={styles.navSectionTitle}>Lab External Sets</div>
                        {questionsData.map((setItem) => (
                            <button
                                key={setItem.id}
                                onClick={() => handleSetSelect(setItem.id)}
                                className={`${styles.setNavItem} ${selectedSetId === setItem.id ? styles.activeSet : ''}`}
                            >
                                <span className={styles.setNumber}>{setItem.setNumber}</span>
                                <div className={styles.setDetails}>
                                    <div className={styles.setName}>Set {setItem.setNumber}</div>
                                    <div className={styles.setDescription}>{setItem.shortTitle}</div>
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
                                <h1 className={styles.dashboardTitle}>Set {currentSet.setNumber}</h1>
                                <p className={styles.dashboardSubtitle}>{currentSet.shortTitle}</p>
                            </div>
                        </div>
                        <div className={styles.headerActions}>
                            <div className={styles.badge}>{currentSet.category}</div>
                            <div className={styles.prevNextGroup}>
                                <button
                                    onClick={goToPrevSet}
                                    disabled={currentSetIndex <= 0}
                                    className={styles.navStepBtn}
                                >
                                    ← Prev
                                </button>
                                <button
                                    onClick={goToNextSet}
                                    disabled={currentSetIndex >= questionsData.length - 1}
                                    className={styles.navStepBtn}
                                >
                                    Next →
                                </button>
                            </div>
                        </div>
                    </header>

                    <div className={styles.tabsContainer}>
                        <button
                            onClick={() => setActiveQuestionTab('q1')}
                            className={`${styles.tabItem} ${activeQuestionTab === 'q1' ? styles.activeTab : ''}`}
                        >
                            Q1: {currentSet.q1Title}
                        </button>
                        <button
                            onClick={() => setActiveQuestionTab('q2')}
                            className={`${styles.tabItem} ${activeQuestionTab === 'q2' ? styles.activeTab : ''}`}
                        >
                            Q2: {currentSet.q2Title}
                        </button>
                        <button
                            onClick={() => setActiveQuestionTab('both')}
                            className={`${styles.tabItem} ${activeQuestionTab === 'both' ? styles.activeTab : ''}`}
                            style={{ flex: '0 0 auto', paddingLeft: '1.1rem', paddingRight: '1.1rem' }}
                        >
                            Both
                        </button>
                    </div>

                    <div className={styles.detailsContainer}>
                        {(activeQuestionTab === 'q1' || activeQuestionTab === 'both') && renderQuestionCard('q1')}
                        {(activeQuestionTab === 'q2' || activeQuestionTab === 'both') && renderQuestionCard('q2')}
                    </div>
                </main>
            </div>
        </div>
    );
}
