import { create } from 'zustand';
import { ApparatusItem } from './types';

interface OpenLabStore {
  isCabinetOpen: boolean;
  placedItems: ApparatusItem[];
  selectedItemId: string | null;
  photogateVelocity: number;
  showInvalidConnectionModal: boolean;
  graphChannelX: 'time' | 'position';
  graphChannelY: 'velocity' | 'energy' | 'angle';

  // Actions
  toggleCabinet: () => void;
  addItem: (item: Omit<ApparatusItem, 'id' | 'x' | 'y' | 'rotation'>) => void;
  removeItem: (id: string) => void;
  selectItem: (id: string | null) => void;
  rotateSelectedItem: (angleDelta: number) => void;
  clearWorkbench: () => void;
  triggerInvalidConnection: () => void;
  dismissInvalidConnection: () => void;
  setGraphChannels: (x: 'time' | 'position', y: 'velocity' | 'energy' | 'angle') => void;
}

export const useOpenLabStore = create<OpenLabStore>((set) => ({
  isCabinetOpen: true,
  placedItems: [
    {
      id: 'stand-1',
      name: 'Retort Stand & Clamp',
      category: 'Supports',
      icon: 'GiTripod',
      x: 200,
      y: 120,
      rotation: 0,
    },
    {
      id: 'bob-1',
      name: '200g Slotted Bob',
      category: 'Masses',
      icon: 'Circle',
      x: 200,
      y: 280,
      rotation: 0,
    },
  ],
  selectedItemId: 'bob-1',
  photogateVelocity: 1.42,
  showInvalidConnectionModal: false,
  graphChannelX: 'time',
  graphChannelY: 'energy',

  toggleCabinet: () => set((state) => ({ isCabinetOpen: !state.isCabinetOpen })),

  addItem: (item) =>
    set((state) => {
      // Simulate invalid assembly if trying to add something without stand
      if (item.category === 'Masses' && !state.placedItems.some((i) => i.category === 'Supports')) {
        return { showInvalidConnectionModal: true };
      }
      const newItem: ApparatusItem = {
        ...item,
        id: `item-${Date.now()}`,
        x: 260 + Math.random() * 60,
        y: 180 + Math.random() * 60,
        rotation: 0,
      };
      return { placedItems: [...state.placedItems, newItem], selectedItemId: newItem.id };
    }),

  removeItem: (id) =>
    set((state) => ({
      placedItems: state.placedItems.filter((i) => i.id !== id),
      selectedItemId: state.selectedItemId === id ? null : state.selectedItemId,
    })),

  selectItem: (id) => set({ selectedItemId: id }),

  rotateSelectedItem: (delta) =>
    set((state) => ({
      placedItems: state.placedItems.map((i) =>
        i.id === state.selectedItemId ? { ...i, rotation: (i.rotation + delta) % 360 } : i
      ),
    })),

  clearWorkbench: () => set({ placedItems: [], selectedItemId: null }),

  triggerInvalidConnection: () => set({ showInvalidConnectionModal: true }),
  dismissInvalidConnection: () => set({ showInvalidConnectionModal: false }),

  setGraphChannels: (x, y) => set({ graphChannelX: x, graphChannelY: y }),
}));
