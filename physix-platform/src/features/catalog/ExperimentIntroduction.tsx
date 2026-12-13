import {
    ArrowLeft,
    ArrowRight,
    Check,
    Clock3,
    FlaskConical,
    Info,
    LockKeyhole,
    MoveRight,
    Play,
    Target,
} from 'lucide-react';
import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';

import { CATALOG, UI } from '@/content/labContent';
import { useLocale } from '@/content/localize';
import { useWorksheetStore } from '@/store/useWorksheetStore';

// Same-direction returns in pendulum-walkthrough.webm, including the two T presses.
const demoCrossings = [14.45, 15.9, 17.3, 18.72, 20.15, 21.57, 22.99, 24.4, 25.82, 27.25, 28.7];

export default function ExperimentIntroduction({
    onStart,
}: {
    onStart: (experimentId?: string) => void;
}) {
    const { locale, localize } = useLocale();

    const [demoCount, setDemoCount] = useState(-1);
    const { experimentId } = useParams();
    const experiment = CATALOG.find((item) => item.id === experimentId);
    const unlocked = useWorksheetStore((state) =>
        experiment ? state.isExperimentUnlocked(experiment.id) : false,
    );
    const records = useWorksheetStore((state) => state.guidedRecords);
    const assessment = useWorksheetStore((state) => state.assessment);
    if (!experiment || !experiment.introductionAvailable)
        return localize(<Navigate to="/" replace />);
    const isOhms = experiment.id === 'ohms-law';
    const videoPath =
        import.meta.env.BASE_URL + 'media/' + (isOhms ? 'ohms-law' : 'pendulum') + '-walkthrough';
    return localize(
        <main className="intro-page page-container">
            <Link className="back-link" to="/">
                <ArrowLeft size={16} />
                {UI.back}
            </Link>
            <div className="intro-grid">
                {experiment.id === 'simple-pendulum' || isOhms ? (
                    <figure className="intro-demonstration">
                        <figcaption>
                            <Play size={17} aria-hidden="true" />
                            <span>Watch one measurement</span>
                            {!isOhms && demoCount >= 0 && (
                                <span className="demo-count" data-complete={demoCount === 10}>
                                    {demoCount}/10 {locale === 'vi' ? 'chu kì' : 'cycles'}
                                </span>
                            )}
                        </figcaption>
                        <video
                            key={experiment.id}
                            onTimeUpdate={
                                isOhms
                                    ? undefined
                                    : (event) => {
                                          const time = event.currentTarget.currentTime;
                                          setDemoCount(
                                              demoCrossings.findLastIndex(
                                                  (crossing) => time >= crossing,
                                              ),
                                          );
                                      }
                            }
                            controls
                            playsInline
                            preload="none"
                            poster={`${videoPath}.jpg`}
                            aria-label={
                                isOhms
                                    ? 'Ohm’s law measurement demonstration'
                                    : 'Pendulum measurement demonstration'
                            }
                        >
                            <source src={`${videoPath}.webm`} type="video/webm" />
                            <track
                                kind="captions"
                                srcLang="vi"
                                label="Tiếng Việt"
                                src={`${videoPath}.vi.vtt`}
                            />
                            <track
                                kind="captions"
                                srcLang="en"
                                label="English"
                                src={`${videoPath}.en.vtt`}
                                default={locale === 'en'}
                            />
                            {isOhms
                                ? 'Connect six wires and record the first reading at 2 V.'
                                : 'Prepare the trial, drag and release the bob, press T to start and stop, then confirm the reading.'}
                        </video>
                    </figure>
                ) : (
                    <div className={`intro-visual art-${experiment.id}`}>
                        <span className="visual-tag">
                            <FlaskConical size={15} /> THE EXPERIMENT BENCH
                        </span>
                        <div className="intro-formula-art">{experiment.formula}</div>
                        <p className="visual-caption">
                            {experiment.available
                                ? 'Prepared apparatus. Your observations.'
                                : 'Introduction preview · interactive workspace coming soon'}
                        </p>
                    </div>
                )}
                <section className="intro-content">
                    <div className="intro-tags">
                        <span className="eyebrow">
                            {experiment.category} / Grade {experiment.grade}
                        </span>
                        <span
                            className={`availability inline ${experiment.available ? 'is-available' : ''}`}
                        >
                            <i />
                            {experiment.available ? UI.available : UI.comingSoon}
                        </span>
                    </div>
                    <h1>{experiment.title}</h1>
                    <p className="intro-lead">{experiment.description}</p>
                    <div className="intro-objectives">
                        <h2>
                            <Target size={18} /> What will you discover?
                        </h2>
                        {experiment.objectives.map((text) => (
                            <p key={text}>
                                <Check size={16} />
                                {text}
                            </p>
                        ))}
                    </div>
                    <div className="formula-card">
                        <span>THE MODEL TO INVESTIGATE</span>
                        <strong>{experiment.formula}</strong>
                    </div>
                    <div className="intro-details">
                        <span>
                            <Clock3 size={16} />
                            {experiment.duration}
                        </span>
                        <span>
                            <FlaskConical size={16} />
                            {experiment.id === 'simple-pendulum'
                                ? '6 trials · 3 comparisons'
                                : experiment.chapter}
                        </span>
                    </div>
                    <button
                        className="button primary intro-start"
                        disabled={!experiment.available}
                        onClick={() => onStart(experiment.id)}
                    >
                        {!experiment.available
                            ? 'Interactive experiment coming soon'
                            : assessment
                              ? 'Start a new Guided attempt'
                              : records.length
                                ? 'Continue Guided'
                                : UI.start}
                        <ArrowRight size={18} />
                    </button>
                    <p className="intro-guided-note">
                        Step-by-step guidance. Your measurements. Your conclusions.
                    </p>
                </section>
            </div>
            <div className="intro-bottom-grid">
                <section className="info-section">
                    <h2>Your apparatus</h2>
                    <div className="apparatus-list">
                        {experiment.apparatus.map((item, i) => (
                            <span key={item}>
                                <span>{String(i + 1).padStart(2, '0')}</span>
                                {item}
                            </span>
                        ))}
                    </div>
                </section>
                <section className="info-section">
                    <h2>
                        <Info size={17} /> Know your model
                    </h2>
                    <p>
                        {experiment.id === 'simple-pendulum'
                            ? 'Length is measured from the suspension point to the centre of the bob. We use g = 9.8 m/s², a massless inextensible string and no damping. The reference formula applies to small release angles of 1°–10°.'
                            : experiment.id === 'ohms-law'
                              ? 'An ammeter measures current in series and a voltmeter measures voltage across a conductor. The Ohm model assumes an ohmic conductor under unchanged conditions.'
                              : 'A stable periodic signal has a frequency equal to the reciprocal of its period. A calibrated time axis is necessary for a valid measurement.'}
                    </p>
                </section>
            </div>
            <aside className="intro-open-option">
                <div className="open-icon">
                    <LockKeyhole size={21} />
                </div>
                <div>
                    <strong>{UI.open}</strong>
                    <p>
                        {!experiment.available
                            ? 'This workspace is not available yet.'
                            : unlocked
                              ? 'Unlocked for this session. Explore the same apparatus at your own pace.'
                              : UI.lockedReason}
                    </p>
                </div>
                <Link
                    className={`button ${unlocked && experiment.available ? 'secondary' : 'disabled-link'}`}
                    aria-disabled={!unlocked || !experiment.available}
                    onClick={(event) => {
                        if (!unlocked || !experiment.available) event.preventDefault();
                    }}
                    to={experiment.id === 'ohms-law' ? '/lab/ohms-law/open' : '/lab/pendulum/open'}
                >
                    {unlocked && experiment.available ? 'Enter Open Lab' : 'Locked'}
                    <MoveRight size={17} />
                </Link>
            </aside>
        </main>,
    );
}
