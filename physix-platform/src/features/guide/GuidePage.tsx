import './guide.css';

import { ArrowRight, ChevronRight, GraduationCap, Play, Presentation } from 'lucide-react';
import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';

import { useLocale } from '@/content/localize';
import { GUIDED_TRIAL_PLAN } from '@/experiments/simple-pendulum/pendulumModel';
import MeasurementDemo from '@/features/catalog/MeasurementDemo';

import { student, teacher } from './topics';

export default function GuidePage() {
    const { locale } = useLocale();
    const vi = locale === 'vi';
    const { audience = 'student', topic = 'start' } = useParams();
    const teaching = audience === 'teacher';
    const topics = teaching ? teacher : student;
    const current = topics.find((item) => item.id === topic);
    const lab = topic === 'pendulum' || topic === 'ohm';
    const base = '/guide/' + audience;
    const path = (id: string) => base + (id === 'start' ? '' : '/' + id);
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [audience, topic]);
    if (!teaching && audience !== 'student') return <Navigate replace to="/guide/student" />;
    if (!current) return <Navigate replace to={base} />;
    const [title, ...steps] = current[locale];
    const index = topics.indexOf(current);
    const next = topics[index + 1];
    const destination = lab
        ? '/experiments/' + (topic === 'ohm' ? 'ohms-law' : 'simple-pendulum')
        : '/';
    return (
        <main className="page-container guide-page">
            <div className="guide-heading">
                <h1>{vi ? 'Hướng dẫn sử dụng PhysiX' : 'Using PhysiX'}</h1>
                <nav aria-label={vi ? 'Đối tượng' : 'Audience'} className="guide-audiences">
                    <Link aria-current={!teaching ? 'page' : undefined} to="/guide/student">
                        <GraduationCap size={19} />
                        {vi ? 'Học sinh' : 'Student guide'}
                    </Link>
                    <Link aria-current={teaching ? 'page' : undefined} to="/guide/teacher">
                        <Presentation size={18} />
                        {vi ? 'Giáo viên' : 'Teacher guide'}
                    </Link>
                </nav>
            </div>
            <div className="guide-layout">
                <nav className="guide-index" aria-label={vi ? 'Mục lục' : 'Contents'}>
                    {topics.map((item, i) => (
                        <Link
                            key={item.id}
                            to={path(item.id)}
                            aria-current={item === current ? 'page' : undefined}
                        >
                            <span>{String(i + 1).padStart(2, '0')}</span>
                            {item[locale][0]}
                            <ChevronRight size={16} />
                        </Link>
                    ))}
                </nav>
                <article aria-labelledby="guide-title">
                    <h2 id="guide-title" aria-live="polite">
                        {title}
                    </h2>
                    <ol>
                        {steps.map((step) =>
                            typeof step === 'string' ? (
                                <li key={step}>{step}</li>
                            ) : (
                                <li key={step[0]}>
                                    <div>
                                        <strong>{step[0]}</strong>
                                        <p>{step[1]}</p>
                                    </div>
                                </li>
                            ),
                        )}
                    </ol>
                    {topic === 'pendulum' && (
                        <details className="guide-trials" key={audience}>
                            <summary>
                                {vi ? 'Xem thông số 6 lượt đo' : 'View all six trial settings'}
                            </summary>
                            <table>
                                <thead>
                                    <tr>
                                        {(vi
                                            ? ['Lượt', 'Chiều dài', 'Khối lượng', 'Góc thả']
                                            : ['Trial', 'Length', 'Mass', 'Angle']
                                        ).map((label) => (
                                            <th key={label} scope="col">
                                                {label}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {GUIDED_TRIAL_PLAN.map((row) => (
                                        <tr key={row.trial}>
                                            <th scope="row">{row.trial}</th>
                                            <td>
                                                {row.lengthM.toLocaleString(locale, {
                                                    minimumFractionDigits: 2,
                                                })}{' '}
                                                m
                                            </td>
                                            <td>{row.massKg * 1000} g</td>
                                            <td>{row.releaseAngleDeg}°</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </details>
                    )}
                    {lab && <MeasurementDemo key={topic} isOhms={topic === 'ohm'} />}
                    {topic === 'start' && (
                        <div className="guide-previews">
                            {topics
                                .filter((t) => t.id === 'pendulum' || t.id === 'ohm')
                                .map((item) => (
                                    <Link key={item.id} to={path(item.id)}>
                                        <img
                                            alt=""
                                            src={
                                                import.meta.env.BASE_URL +
                                                'media/' +
                                                (item.id === 'ohm' ? 'ohms-law' : 'pendulum') +
                                                '-walkthrough.jpg'
                                            }
                                        />
                                        <span>
                                            <Play size={15} fill="currentColor" />
                                            {item[locale][0]}
                                        </span>
                                    </Link>
                                ))}
                        </div>
                    )}
                    <footer>
                        <Link className="button primary" to={destination}>
                            {lab
                                ? vi
                                    ? 'Mở thí nghiệm'
                                    : 'Open experiment'
                                : vi
                                  ? 'Đến thư viện'
                                  : 'Go to library'}
                            <ArrowRight size={16} />
                        </Link>
                        {next && (
                            <Link className="guide-next" to={path(next.id)}>
                                {next[locale][0]}
                                <ChevronRight size={16} />
                            </Link>
                        )}
                    </footer>
                </article>
            </div>
        </main>
    );
}
