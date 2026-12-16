import {
    ArrowRight,
    BookOpen,
    Clock3,
    FlaskConical,
    LockKeyhole,
    Search,
    Sparkles,
} from 'lucide-react';
import type { Dispatch, SetStateAction } from 'react';
import { Link } from 'react-router-dom';

import { CATALOG, UI } from '@/content/labContent';
import { useLocale } from '@/content/localize';

import LibraryIllustration from './LibraryIllustration';
import { grades, useCurriculum } from './useCurriculum';

type TextState = [string, Dispatch<SetStateAction<string>>];

export default function ExperimentGrid({
    queryState,
    chapterState,
}: {
    queryState: TextState;
    chapterState: TextState;
}) {
    const { localize, t, locale } = useLocale();
    const vi = locale === 'vi';
    const { grade, chooseGrade, chapters, entries, loading, failed, retry } = useCurriculum(
        ...chapterState,
    );
    const [chapter, setChapter] = chapterState;
    const lessons = new Map(entries);
    const upcoming = !!grade && !loading && !failed && !chapters.length;
    const chapterLabel = vi ? 'Chương' : 'Chapter';
    const ordered = grade
        ? entries.flatMap(([id]) => CATALOG.filter((item) => item.useCaseId === id))
        : [...CATALOG].sort(
              (a, b) => Number(a.useCaseId.split('.')[1]) - Number(b.useCaseId.split('.')[1]),
          );

    const [query, setQuery] = queryState;
    const normalize = (value: string) =>
        value
            .toLowerCase()
            .normalize('NFD')
            .replace(/\p{Diacritic}/gu, '')
            .replace(/đ/g, 'd');
    const term = normalize(query.trim());
    const visible = ordered.filter((experiment) => {
        if (!term) return true;
        const fields: string[] = [experiment.title, experiment.description, experiment.category];
        const curriculum = lessons.get(experiment.useCaseId);
        if (curriculum) {
            fields.push(curriculum.chapter[locale]);
            if (curriculum.lesson) fields.push((vi ? 'Bài ' : 'Lesson ') + curriculum.lesson);
        }
        if (experiment.introductionAvailable) {
            fields.push(experiment.chapter, ...experiment.apparatus);
        }
        return (
            normalize(experiment.useCaseId).includes(term) ||
            fields.some(
                (field) => normalize(field).includes(term) || normalize(t(field)).includes(term),
            )
        );
    });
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
                <div className="curriculum-row">
                    <div
                        className="grade-picker"
                        role="group"
                        aria-label={vi ? 'Chọn lớp' : 'Choose grade'}
                    >
                        {[0, ...grades].map((value) => (
                            <button
                                key={value}
                                type="button"
                                aria-pressed={grade === value}
                                onClick={() => chooseGrade(value)}
                            >
                                {value === 0
                                    ? vi
                                        ? 'Tất cả lớp'
                                        : 'All grades'
                                    : (vi ? 'Lớp ' : 'Grade ') + value}
                            </button>
                        ))}
                    </div>
                    <label className="chapter-picker">
                        <BookOpen size={16} aria-hidden="true" />
                        <select
                            aria-label={vi ? 'Chọn chương' : 'Choose chapter'}
                            value={chapter}
                            disabled={!chapters.length}
                            onChange={(event) => setChapter(event.target.value)}
                        >
                            <option value="">
                                {!grade
                                    ? vi
                                        ? 'Chọn lớp để xem chương'
                                        : 'Choose a grade first'
                                    : vi
                                      ? 'Tất cả chương'
                                      : 'All chapters'}
                            </option>
                            {chapters.map((item) => (
                                <option key={item.number} value={item.number}>
                                    {chapterLabel + ' ' + item.number + ' · ' + item[locale]}
                                </option>
                            ))}
                        </select>
                    </label>
                </div>
            </section>
            <div className="section-heading catalogue-heading">
                <h2>Choose your next discovery</h2>
                <span className="muted small" role="status">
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
                            <span className="eyebrow">
                                {experiment.category}
                                {grade !== 0 && (
                                    <span className="lesson-tag">
                                        {' · ' +
                                            chapterLabel +
                                            ' ' +
                                            lessons.get(experiment.useCaseId)?.chapter.number}
                                        {lessons.get(experiment.useCaseId)?.lesson &&
                                            (vi ? ' · Bài ' : ' · Lesson ') +
                                                lessons.get(experiment.useCaseId)?.lesson}
                                    </span>
                                )}
                            </span>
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
            {loading && (
                <p role="status">{vi ? 'Đang tải danh sách chương…' : 'Loading chapters…'}</p>
            )}
            {failed && (
                <div className="empty-state" role="alert">
                    <h3>{vi ? 'Không tải được danh sách chương' : 'Could not load chapters'}</h3>
                    <button className="button secondary" onClick={retry}>
                        {vi ? 'Thử lại' : 'Retry'}
                    </button>
                </div>
            )}
            {upcoming && (
                <div className="empty-state" role="status">
                    <BookOpen size={30} />
                    <h3>
                        {vi
                            ? 'Thí nghiệm lớp ' + grade + ' sắp ra mắt'
                            : 'Grade ' + grade + ' experiments coming soon'}
                    </h3>
                    <button className="button secondary" onClick={() => chooseGrade(11)}>
                        {vi ? 'Xem lớp 11' : 'Explore Grade 11'}
                    </button>
                </div>
            )}
            {!loading && !failed && !upcoming && !visible.length && (
                <div className="empty-state">
                    <Search size={32} />
                    <h3>No experiments found</h3>
                    <p>Try a different keyword or clear your filters.</p>
                    <button
                        className="button secondary"
                        onClick={() => {
                            chooseGrade(0);
                            setQuery('');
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
