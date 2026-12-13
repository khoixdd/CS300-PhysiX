import {
    Activity,
    ArrowRight,
    Clock3,
    DraftingCompass,
    FlaskConical,
    LayoutGrid,
    LockKeyhole,
    Magnet,
    Ruler,
    Search,
    Sparkles,
    Thermometer,
    Zap,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

import { CATALOG, EXPERIMENT_CATEGORIES, UI } from '@/content/labContent';
import { useLocale } from '@/content/localize';

import LibraryIllustration from './LibraryIllustration';

const categoryIcons = {
    'All experiments': LayoutGrid,
    Measurement: Ruler,
    Mechanics: DraftingCompass,
    Waves: Activity,
    Electricity: Zap,
    Thermodynamics: Thermometer,
    Magnetism: Magnet,
};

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
            <section aria-label="Search and filter experiments" className="library-toolbar">
                <div className="library-heading">
                    <LibraryIllustration />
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
                    <label className="search-field">
                        <Search size={19} />
                        <input
                            aria-label="Search experiments"
                            placeholder="Find an experiment or a topic…"
                            value={query}
                            onChange={(event) => setQuery(event.target.value)}
                        />
                    </label>
                </div>
                <div className="library-filters" role="group" aria-label="Experiment category">
                    {EXPERIMENT_CATEGORIES.map((label) => {
                        const Icon = categoryIcons[label];
                        return (
                            <button
                                key={label}
                                className={
                                    category === label ? 'filter-chip active' : 'filter-chip'
                                }
                                aria-pressed={category === label}
                                onClick={() => setCategory(label)}
                            >
                                <Icon size={16} aria-hidden="true" />
                                {label}
                            </button>
                        );
                    })}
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
                            <img
                                className="catalogue-artwork"
                                src={`${import.meta.env.BASE_URL}media/catalog/${experiment.id}.webp`}
                                alt=""
                                loading="lazy"
                            />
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
