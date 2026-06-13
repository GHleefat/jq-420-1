import { create } from "zustand";
import type { Project, Shot, ShotType } from "../types";

interface StoryboardState {
  project: Project;
  addShot: (shot: Omit<Shot, "id" | "order" | "createdAt">) => void;
  updateShot: (id: string, updates: Partial<Shot>) => void;
  deleteShot: (id: string) => void;
  reorderShots: (fromIndex: number, toIndex: number) => void;
  setTargetDuration: (seconds: number) => void;
  setTitle: (title: string) => void;
  getTotalDuration: () => number;
  isOverDuration: () => boolean;
  loadFromStorage: () => void;
  saveToStorage: () => void;
}

const STORAGE_KEY = "storyboard-project";

const generateId = (): string => {
  return Math.random().toString(36).substring(2, 9);
};

const createMockData = (): Project => {
  const now = Date.now();
  return {
    id: generateId(),
    title: "未命名项目",
    targetDuration: 60,
    shots: [
      {
        id: generateId(),
        order: 0,
        sceneType: "全景",
        description: "清晨阳光穿过树林，主角从远处走来",
        dialogue: "（旁白）新的一天开始了",
        duration: 5,
        notes: "使用无人机航拍",
        createdAt: now,
      },
      {
        id: generateId(),
        order: 1,
        sceneType: "中景",
        description: "主角停下脚步，抬头望向天空",
        dialogue: "深呼吸，微笑",
        duration: 3,
        notes: "自然采光",
        createdAt: now + 1,
      },
      {
        id: generateId(),
        order: 2,
        sceneType: "特写",
        description: "主角手中的旧照片，手指轻轻划过",
        dialogue: "「一切都会好起来的」",
        duration: 4,
        notes: "浅景深，焦点在照片上",
        createdAt: now + 2,
      },
    ],
    createdAt: now,
    updatedAt: now,
  };
};

const defaultProject: Project = createMockData();

const saveProjectToStorage = (project: Project): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(project));
  } catch (e) {
    console.error("Failed to save project:", e);
  }
};

const loadProjectFromStorage = (): Project | null => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error("Failed to load project:", e);
  }
  return null;
};

export const useStoryboardStore = create<StoryboardState>((set, get) => ({
  project: defaultProject,

  addShot: (shotData) => {
    set((state) => {
      const newShot: Shot = {
        ...shotData,
        id: generateId(),
        order: state.project.shots.length,
        createdAt: Date.now(),
      };
      const updatedProject = {
        ...state.project,
        shots: [...state.project.shots, newShot],
        updatedAt: Date.now(),
      };
      saveProjectToStorage(updatedProject);
      return { project: updatedProject };
    });
  },

  updateShot: (id, updates) => {
    set((state) => {
      const updatedShots = state.project.shots.map((shot) =>
        shot.id === id ? { ...shot, ...updates } : shot
      );
      const updatedProject = {
        ...state.project,
        shots: updatedShots,
        updatedAt: Date.now(),
      };
      saveProjectToStorage(updatedProject);
      return { project: updatedProject };
    });
  },

  deleteShot: (id) => {
    set((state) => {
      const filteredShots = state.project.shots
        .filter((shot) => shot.id !== id)
        .map((shot, index) => ({ ...shot, order: index }));
      const updatedProject = {
        ...state.project,
        shots: filteredShots,
        updatedAt: Date.now(),
      };
      saveProjectToStorage(updatedProject);
      return { project: updatedProject };
    });
  },

  reorderShots: (fromIndex, toIndex) => {
    set((state) => {
      const shots = [...state.project.shots];
      const [removed] = shots.splice(fromIndex, 1);
      shots.splice(toIndex, 0, removed);
      const reorderedShots = shots.map((shot, index) => ({
        ...shot,
        order: index,
      }));
      const updatedProject = {
        ...state.project,
        shots: reorderedShots,
        updatedAt: Date.now(),
      };
      saveProjectToStorage(updatedProject);
      return { project: updatedProject };
    });
  },

  setTargetDuration: (seconds) => {
    set((state) => {
      const updatedProject = {
        ...state.project,
        targetDuration: seconds,
        updatedAt: Date.now(),
      };
      saveProjectToStorage(updatedProject);
      return { project: updatedProject };
    });
  },

  setTitle: (title) => {
    set((state) => {
      const updatedProject = {
        ...state.project,
        title,
        updatedAt: Date.now(),
      };
      saveProjectToStorage(updatedProject);
      return { project: updatedProject };
    });
  },

  getTotalDuration: () => {
    return get().project.shots.reduce((sum, shot) => sum + shot.duration, 0);
  },

  isOverDuration: () => {
    const state = get();
    return state.getTotalDuration() > state.project.targetDuration;
  },

  loadFromStorage: () => {
    const stored = loadProjectFromStorage();
    if (stored) {
      set({ project: stored });
    }
  },

  saveToStorage: () => {
    saveProjectToStorage(get().project);
  },
}));
