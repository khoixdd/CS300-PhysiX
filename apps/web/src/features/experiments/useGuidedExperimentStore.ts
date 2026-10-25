import { create } from 'zustand';
import { MeasurementRecord, GraphDataPoint } from './types';

export interface LabMission {
  id: string;
  targetAngle: number;
  label: string;
  description: string;
  isCompleted: boolean;
  recordedT?: number;
}

interface GuidedExperimentStore {
  // Parameters
  stringLength: number;
  isLengthConfirmed: boolean;
  initialAngle: number;
  currentAngle: number;
  bobMass: number;
  gravity: number;

  // Step Progression
  currentStep: number;
  completedSteps: number[];

  // Missions Checklist
  missions: LabMission[];

  // Simulation clock and states
  isArmed: boolean;
  isRunning: boolean;
  isSwinging: boolean;
  time: number;

  // Measurement results
  records: MeasurementRecord[];
  graphData: GraphDataPoint[];

  // Modals & Popups
  showA1Tooltip: boolean;
  showA2Toast: boolean;
  showA3Toast: boolean;
  showA4Modal: boolean;
  showA6Modal: boolean;
  showCompletionEvaluationModal: boolean;

  // Actions
  setStringLength: (len: number) => void;
  confirmStringLength: () => void;
  setInitialAngle: (angle: number) => void;
  setCurrentAngle: (angle: number) => void;
  armMeasurement: () => void;
  startSwinging: () => void;
  pauseSimulation: () => void;
  resetTrial: () => void;
  restartExperiment: () => void;
  recordTrial: () => void;
  nextTrial: () => void;
  tick: (dt: number, angle: number) => void;

  // Modals
  setShowA1Tooltip: (show: boolean) => void;
  setShowA2Toast: (show: boolean) => void;
  setShowA3Toast: (show: boolean) => void;
  setShowA4Modal: (show: boolean) => void;
  setShowA6Modal: (show: boolean) => void;
  setShowCompletionEvaluationModal: (show: boolean) => void;
}

const defaultMissions: LabMission[] = [
  {
    id: 'm1',
    targetAngle: 15,
    label: 'Mission 1: Standard Angle (15°)',
    description: 'Verify textbook small-angle formula with thread length l = 1.00m.',
    isCompleted: false,
  },
  {
    id: 'm2',
    targetAngle: 20,
    label: 'Mission 2: Transitional Angle (20°)',
    description: 'Observe slight deviation as non-linear factors begin to appear.',
    isCompleted: false,
  },
  {
    id: 'm3',
    targetAngle: 30,
    label: 'Mission 3: Large Angle (30°+)',
    description: 'Examine pronounced period elongation (up to 90° free swing).',
    isCompleted: false,
  },
];

export const useGuidedExperimentStore = create<GuidedExperimentStore>((set, get) => ({
  stringLength: 1.0,
  isLengthConfirmed: false,
  initialAngle: 15,
  currentAngle: 0,
  bobMass: 0.2,
  gravity: 9.8,

  currentStep: 1,
  completedSteps: [],
  missions: defaultMissions,

  isArmed: false,
  isRunning: false,
  isSwinging: false,
  time: 0,

  records: [],
  graphData: [],

  showA1Tooltip: false,
  showA2Toast: false,
  showA3Toast: false,
  showA4Modal: false,
  showA6Modal: false,
  showCompletionEvaluationModal: false,

  setStringLength: (len) => set({ stringLength: len, isLengthConfirmed: false }),

  confirmStringLength: () =>
    set((state) => ({
      isLengthConfirmed: true,
      currentStep: Math.max(state.currentStep, 2),
      completedSteps: Array.from(new Set([...state.completedSteps, 1])),
    })),

  // Allows angle up to 90 degrees
  setInitialAngle: (angle) => {
    set({ initialAngle: Math.abs(angle), currentAngle: angle });
  },

  setCurrentAngle: (angle) => set({ currentAngle: angle }),

  armMeasurement: () =>
    set({
      isArmed: true,
      isRunning: false,
      isSwinging: false,
      time: 0,
      currentStep: 3,
      showA1Tooltip: false,
    }),

  startSwinging: () =>
    set((state) => ({
      isArmed: false,
      isRunning: true,
      isSwinging: true,
      currentStep: 4,
      completedSteps: Array.from(new Set([...state.completedSteps, 2, 3])),
    })),

  pauseSimulation: () =>
    set((state) => ({
      isRunning: false,
      currentStep: 5,
      completedSteps: Array.from(new Set([...state.completedSteps, 4])),
    })),

  resetTrial: () =>
    set({
      isRunning: false,
      isSwinging: false,
      isArmed: false,
      time: 0,
      currentAngle: 0,
      currentStep: 2,
    }),

  restartExperiment: () =>
    set({
      stringLength: 1.0,
      isLengthConfirmed: false,
      initialAngle: 15,
      currentAngle: 0,
      currentStep: 1,
      completedSteps: [],
      missions: defaultMissions,
      isArmed: false,
      isRunning: false,
      isSwinging: false,
      time: 0,
      records: [],
      graphData: [],
      showA6Modal: false,
      showCompletionEvaluationModal: false,
    }),

  recordTrial: () => {
    const { time, stringLength, bobMass, gravity, initialAngle, records, missions } = get();
    if (time === 0) {
      set({ showA2Toast: true });
      setTimeout(() => set({ showA2Toast: false }), 4000);
      return;
    }

    // Theoretical period with non-linear elongation Taylor factor: (1 + 1/16 * theta^2)
    const thetaRad = (initialAngle * Math.PI) / 180;
    const baseT = 2 * Math.PI * Math.sqrt(stringLength / gravity);
    const nonLinearFactor = 1 + (1 / 16) * Math.pow(thetaRad, 2);
    const calculatedT = baseT * nonLinearFactor;
    const measuredT = Number((calculatedT * (0.985 + Math.random() * 0.03)).toFixed(2));
    const theoreticalSmallT = Number(baseT.toFixed(2));
    const error = Number((Math.abs((measuredT - theoreticalSmallT) / theoreticalSmallT) * 100).toFixed(1));

    const newRecord: MeasurementRecord = {
      trialNumber: records.length + 1,
      length: stringLength,
      mass: bobMass,
      measuredPeriod: measuredT,
      theoreticalPeriod: theoreticalSmallT,
      errorPercentage: error,
      timestamp: Date.now(),
    };

    // Check which mission matches closest
    const updatedMissions = missions.map((m) => {
      if (!m.isCompleted && Math.abs(initialAngle - m.targetAngle) <= 4) {
        return { ...m, isCompleted: true, recordedT: measuredT };
      }
      return m;
    });

    set((state) => ({
      records: [...state.records, newRecord],
      missions: updatedMissions,
      completedSteps: Array.from(new Set([...state.completedSteps, 5])),
    }));
  },

  nextTrial: () =>
    set({
      isArmed: false,
      isRunning: false,
      isSwinging: false,
      time: 0,
      currentAngle: 0,
      currentStep: 2,
    }),

  tick: (dt, angle) =>
    set((state) => {
      const newTime = Number((state.time + dt).toFixed(2));
      const newPoint: GraphDataPoint = {
        time: newTime,
        angle: Number(angle.toFixed(1)),
      };
      const updatedGraph = [...state.graphData, newPoint];
      return {
        time: newTime,
        currentAngle: angle,
        graphData: updatedGraph.length > 80 ? updatedGraph.slice(-80) : updatedGraph,
      };
    }),

  setShowA1Tooltip: (show) => set({ showA1Tooltip: show }),
  setShowA2Toast: (show) => set({ showA2Toast: show }),
  setShowA3Toast: (show) => set({ showA3Toast: show }),
  setShowA4Modal: (show) => set({ showA4Modal: show }),
  setShowA6Modal: (show) => set({ showA6Modal: show }),
  setShowCompletionEvaluationModal: (show) => set({ showCompletionEvaluationModal: show }),
}));
