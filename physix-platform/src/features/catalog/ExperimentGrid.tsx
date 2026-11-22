import { ArrowRight, Clock3, FlaskConical, LockKeyhole, Search, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

import { CATALOG, EXPERIMENT_CATEGORIES, UI } from '@/content/labContent';
import { useLocale } from '@/content/localize';

import ExperimentArtwork from './ExperimentArtwork';

export default function ExperimentGrid() {
    const { localize, t } = useLocale();

    const [query, setQuery] = useState('');
    const [category, setCategory] = useState('All experiments');
    const [availableOnly, setAvailableOnly] = useState(false);
    const normalize = (value: string) =>
        value
            .toLowerCase()
            .normalize('NFD')
            .replace(/\p{Diacritic}/gu, '')
            .replace(/đ/g, 'd');
    const visible = CATALOG.filter(
        (experiment) =>
            normalize(
                `${experiment.title} ${experiment.description} ${experiment.category} ${experiment.useCaseId} ${t(experiment.title)} ${t(experiment.description)} ${t(experiment.category)} ${experiment.introductionAvailable ? t(experiment.chapter) : ''}`,
            ).includes(normalize(query.trim())) &&
            (category === 'All experiments' || experiment.category === category) &&
            (!availableOnly || experiment.available),
    ).sort((a, b) => Number(a.useCaseId.split('.')[1]) - Number(b.useCaseId.split('.')[1]));
    return localize(
        <main className="library-page page-container">
            <div className="library-heading">
                <span className="eyebrow">
                    <FlaskConical size={14} /> YOUR VIRTUAL PHYSICS LAB
                </span>
                <h1>
                    A little curiosity.
                    <br />
                    <span>A whole world to discover.</span>
                </h1>
                <p>
                    Explore physics with your own hands. Set up an experiment,
                    <br className="desktop-break" /> make observations, and discover what your
                    measurements tell you.
                </p>
            </div>
            <div className="library-meta">
                <span className="grade-pill">
                    Physics <span>·</span> Experiment collection
                </span>
                <span>Explore the full experiment collection</span>
            </div>
            <section aria-label="Search and filter experiments" className="library-toolbar">
                <label className="search-field">
                    <Search size={19} />
                    <input
                        aria-label="Search experiments"
                        placeholder="Find an experiment or a topic…"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                    />
                    <kbd>Search</kbd>
                </label>
                <div className="library-filters" role="group" aria-label="Experiment category">
                    {EXPERIMENT_CATEGORIES.map((label) => (
                        <button
                            key={label}
                            className={category === label ? 'filter-chip active' : 'filter-chip'}
                            aria-pressed={category === label}
                            onClick={() => setCategory(label)}
                        >
                            {label}
                        </button>
                    ))}
                    <label className="available-filter">
                        <input
                            type="checkbox"
                            checked={availableOnly}
                            onChange={(event) => setAvailableOnly(event.target.checked)}
                        />
                        Available now
                    </label>
                </div>
            </section>
            <div className="section-heading catalogue-heading">
                <h2>Choose your next discovery</h2>
                <span className="muted small">
                    {visible.length} {visible.length === 1 ? 'experiment' : 'experiments'}
                </span>
            </div>
            <div className="experiment-grid">
                {visible.map((experiment) => (
                    <article
                        className={`experiment-card ${!experiment.available ? 'planned-card' : ''}`}
                        key={experiment.id}
                        data-use-case={experiment.useCaseId}
                        data-category={experiment.category}
                    >
                        <div className={`experiment-art art-${experiment.id}`}>
                            <span
                                className={`availability ${experiment.available ? 'is-available' : ''}`}
                            >
                                <i />
                                {experiment.available ? UI.available : UI.comingSoon}
                            </span>
                            {!experiment.introductionAvailable ? (
                                <ExperimentArtwork kind={experiment.artwork} />
                            ) : experiment.id === 'simple-pendulum' ? (
                                <div className="pendulum-illustration" aria-hidden="true">
                                    <span className="art-base" />
                                    <span className="art-stand" />
                                    <span className="art-arm" />
                                    <span className="art-string" />
                                    <span className="art-bob" />
                                    <span className="art-guide" />
                                </div>
                            ) : experiment.id === 'ohms-law' ? (
                                <div className="circuit-illustration" aria-hidden="true">
                                    <span className="art-supply">
                                        <small>DC SOURCE</small>
                                        <b>
                                            2.00<span> V</span>
                                        </b>
                                        <i />
                                        <i />
                                    </span>
                                    <span className="art-meter">
                                        A<small>0.02</small>
                                    </span>
                                    <span className="art-wire" />
                                    <span className="art-resistor">100 Ω</span>
                                </div>
                            ) : (
                                <div className="wave-illustration" aria-hidden="true">
                                    <span>∿</span>
                                    <span>∿</span>
                                    <span>∿</span>
                                </div>
                            )}
                            <span className="art-caption">
                                {experiment.id === 'simple-pendulum'
                                    ? 'Observe. Measure. Discover.'
                                    : 'A new investigation is on its way.'}
                            </span>
                            {experiment.introductionAvailable && (
                                <Link
                                    className="art-open-link"
                                    tabIndex={-1}
                                    to={`/experiments/${experiment.id}`}
                                    aria-label={`View ${experiment.title} introduction`}
                                />
                            )}
                        </div>
                        <div className="experiment-card-body">
                            <span className="eyebrow">{experiment.category}</span>
                            <h3>
                                {experiment.introductionAvailable ? (
                                    <Link to={`/experiments/${experiment.id}`}>
                                        {experiment.title}
                                    </Link>
                                ) : (
                                    experiment.title
                                )}
                            </h3>
                            <p>{experiment.description}</p>
                            <div className="card-foot">
                                {experiment.introductionAvailable ? (
                                    <Link
                                        className="text-link"
                                        to={`/experiments/${experiment.id}`}
                                    >
                                        Explore experiment <ArrowRight size={16} />
                                    </Link>
                                ) : (
                                    <span className="planned-experiment-label">
                                        <LockKeyhole size={13} />
                                        Simulation coming soon
                                    </span>
                                )}
                                {experiment.duration && (
                                    <span>
                                        <Clock3 size={14} />
                                        {experiment.duration}
                                    </span>
                                )}
                            </div>
                        </div>
                    </article>
                ))}
            </div>
            {!visible.length && (
                <div className="empty-state">
                    <Search size={32} />
                    <h3>No experiments found</h3>
                    <p>Try a different keyword or clear your filters.</p>
                    <button
                        className="button secondary"
                        onClick={() => {
                            setQuery('');
                            setCategory('All experiments');
                            setAvailableOnly(false);
                        }}
                    >
                        Clear filters
                    </button>
                </div>
            )}
            <div className="library-note">
                <div className="note-icon">
                    <Sparkles size={20} />
                </div>
                <div>
                    <strong>A guided path to understanding</strong>
                    <p>
                        Every investigation starts with Guided Lab. Complete it successfully to
                        unlock a supported Open Lab for that experiment.
                    </p>
                </div>
                <LockKeyhole size={19} />
            </div>
            <footer className="library-footer">
                <span>PhysiX · Learn through observation</span>
                <span>Designed for desktop and laptop browsers</span>
            </footer>
        </main>,
    );
}
