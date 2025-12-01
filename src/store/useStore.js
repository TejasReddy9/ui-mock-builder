import { create } from 'zustand';
import { nanoid } from 'nanoid'; // `npm install nanoid` for unique IDs

export const useStore = create((set, get) => ({
  components: [], // Our main array of components on the canvas
  selectedComponentId: null,

  // --- History for Undo/Redo ---
  history: [],
  future: [],

  // --- Actions ---

  /**
   * A generic "setter" for state that also saves history.
   * This is the *only* function that should directly 'set' component state.
   */
  _updateComponentsAndHistory: (newComponents) => {
    const { components } = get();
    set({
      components: newComponents,
      history: [...get().history, components], // Add current state to history
      future: [], // Clear future on new action
    });
  },

  /**
   * Adds a new component to the canvas
   * @param {string} type - 'button', 'text', 'image'
   */
  addComponent: (type, position) => {
    const newComponent = {
      id: nanoid(),
      type: type,
      x: position.x || 50, // Use drop position
      y: position.y || 50, // Use drop position
      width: 100,
      height: type === 'button' ? 40 : 100,
      rotation: 0,
      props: {
        text: type === 'button' ? 'Button' : 'Text Label',
        fontSize: 16,
        color: '#000000',
      },
    };

    const newComponents = [...get().components, newComponent];
    get()._updateComponentsAndHistory(newComponents);
  },

  /**
   * Updates a single component's properties (e.g., onDragEnd, onTransformEnd)
   * @param {string} id - The ID of the component to update
   * @param {object} newProps - The new properties to merge (e.g., { x, y, width })
   */
  updateComponent: (id, newProps) => {
    const newComponents = get().components.map((comp) =>
      comp.id === id ? { ...comp, ...newProps } : comp
    );
    get()._updateComponentsAndHistory(newComponents);
  },

  setSelectedComponentId: (id) => {
    set({ selectedComponentId: id });
  },

  /**
   * Loads an entire project state, replacing the current one.
   * Resets the undo/redo history.
   * @param {Array} newComponents - The array of components to load.
   */
  loadProject: (newComponents) => {
    set({
      components: newComponents,
      history: [], // Clear history
      future: [], // Clear future
      selectedComponentId: null, // Deselect anything
    });
  },

  // --- Undo/Redo Actions ---
  undo: () => {
    const { history, components } = get();
    if (history.length === 0) return;

    const previousState = history[history.length - 1];
    set({
      components: previousState,
      history: history.slice(0, -1),
      future: [components, ...get().future], // Add current state to future
    });
  },

  redo: () => {
    const { future, components } = get();
    if (future.length === 0) return;

    const nextState = future[0];
    set({
      components: nextState,
      history: [...get().history, components], // Add current state to history
      future: future.slice(1),
    });
  },
}));
