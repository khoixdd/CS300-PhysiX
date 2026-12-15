import './App.css';

import { ArrowRight, Atom, CircleHelp, FlaskConical } from 'lucide-react';
import { lazy, Suspense, useState } from 'react';
import {
    HashRouter,
    Link,
    Navigate,
    Route,
    Routes,
    useLocation,
    useNavigate,
} from 'react-router-dom';

import LanguageSwitcher from '@/components/lab/LanguageSwitcher';
import Modal from '@/components/lab/Modal';
import { UI } from '@/content/labContent';
import { useLocale } from '@/content/localize';
import ExperimentGrid from '@/features/catalog/ExperimentGrid';
import ExperimentIntroduction from '@/features/catalog/ExperimentIntroduction';
import PendulumResults from '@/features/worksheet/PendulumResults';
import SessionSummaryExport from '@/features/worksheet/SessionSummaryExport';
import { useWorksheetStore } from '@/store/useWorksheetStore';

const PendulumWorkspace = lazy(() => import('@/features/pendulum-workspace/PendulumWorkspace'));
const OhmsLawWorkspace = lazy(() => import('@/features/ohms-law-workspace/OhmsLawWorkspace'));
const OhmsLawResults = lazy(() => import('@/features/worksheet/OhmsLawResults'));

function LaboratoryApp() {
    const { localize } = useLocale();

    const location = useLocation();
    const navigate = useNavigate();
    const workspace = location.pathname.startsWith('/lab/');
    const [help, setHelp] = useState(false);
    const [restart, setRestart] = useState(false);
    const start = (experimentId?: string) => {
        if (experimentId === 'ohms-law') {
            navigate('/lab/ohms-law/guided');
            return;
        }
        if (useWorksheetStore.getState().assessment) setRestart(true);
        else navigate('/lab/pendulum/guided');
    };
    return localize(
        <div className="physix-app">
            {!workspace && (
                <header className="app-header">
                    <div className="app-header-inner">
                        <Link className="brand" to="/" aria-label="PhysiX home">
                            <span>
                                <Atom size={23} strokeWidth={1.8} />
                            </span>
                            PhysiX
                        </Link>
                        <nav aria-label="Main navigation">
                            <Link className={location.pathname === '/' ? 'active' : ''} to="/">
                                {UI.library}
                            </Link>
                        </nav>
                        <div className="app-header-end">
                            <LanguageSwitcher />
                            <span className="header-grade">
                                <FlaskConical size={15} />
                                Physics laboratory
                            </span>
                            <button
                                className="icon-button header-help"
                                aria-label="How it works"
                                aria-haspopup="dialog"
                                onClick={() => setHelp(true)}
                            >
                                <CircleHelp size={18} aria-hidden="true" />
                                <span>How it works</span>
                            </button>
                        </div>
                    </div>
                </header>
            )}
            <Suspense
                fallback={
                    <main className="empty-state" role="status">
                        Preparing your experiment workspace…
                    </main>
                }
            >
                <Routes>
                    <Route path="/" element={<ExperimentGrid />} />
                    <Route
                        path="/experiments/:experimentId"
                        element={<ExperimentIntroduction onStart={start} />}
                    />
                    <Route
                        path="/lab/pendulum/:mode"
                        element={<PendulumWorkspace key={location.pathname} />}
                    />
                    <Route
                        path="/lab/ohms-law/:mode"
                        element={<OhmsLawWorkspace key={location.pathname} />}
                    />
                    <Route
                        path="/lab/ohms-law"
                        element={<Navigate to="/lab/ohms-law/guided" replace />}
                    />
                    <Route
                        path="/results/ohms-law/:mode"
                        element={<OhmsLawResults key={location.pathname} />}
                    />
                    <Route
                        path="/results/:mode"
                        element={<PendulumResults key={location.pathname} />}
                    />
                    <Route
                        path="/export/:mode"
                        element={<SessionSummaryExport key={location.pathname} />}
                    />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </Suspense>
            {help && (
                <Modal title="A guided path to discovery" onClose={() => setHelp(false)}>
                    <div className="guide-steps">
                        <p>
                            <b>01 / Choose an experiment</b>
                            Choose a grade and chapter or search by name. Open the introduction,
                            then start Guided Lab.
                        </p>
                        <p>
                            <b>02 / Move the camera</b>
                            Drag on empty space to rotate, right-drag to pan and scroll to zoom.
                            Select Default view to reset the camera.
                        </p>
                        <p>
                            <b>03 / Simple Pendulum</b>
                            Select Run, then drag and release the bob. Press T at the first
                            left-to-right crossing of 0°. Count from zero. Count only crossings in
                            the same direction. Press T again after 10 full cycles in Guided Lab or
                            the chosen N in Open Lab.
                        </p>
                        <p>
                            <b>04 / Ohm’s Law</b>
                            Open switch K before wiring. Select two terminals or use Auto-wire.
                            Close K, set the voltage, then select Record trial and Confirm. Use
                            Measure again to discard the provisional reading.
                        </p>
                        <p>
                            <b>05 / Keep your readings</b>
                            Pass Guided Lab to unlock Open Lab for that experiment. Reloading this
                            tab keeps confirmed readings only. Closing the tab ends the session.
                        </p>
                    </div>
                    <div className="modal-actions">
                        <button className="button primary" onClick={() => setHelp(false)}>
                            Let’s explore <ArrowRight size={16} />
                        </button>
                    </div>
                </Modal>
            )}
            {restart && (
                <Modal title="Start a new Guided attempt?" onClose={() => setRestart(false)}>
                    <p>
                        This clears the previous attempt’s measurements and conclusions. An Open Lab
                        unlock earned in this session is preserved.
                    </p>
                    <div className="modal-actions">
                        <button className="button secondary" onClick={() => setRestart(false)}>
                            Cancel
                        </button>
                        <button
                            className="button primary"
                            onClick={() => {
                                useWorksheetStore.getState().restart('guided');
                                setRestart(false);
                                navigate('/lab/pendulum/guided');
                            }}
                        >
                            Start new attempt
                        </button>
                    </div>
                </Modal>
            )}
        </div>,
    );
}
export default function App() {
    const { localize } = useLocale();

    return localize(
        <HashRouter>
            <LaboratoryApp />
        </HashRouter>,
    );
}
