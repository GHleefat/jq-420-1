export type ShotType =
  | "大远景"
  | "远景"
  | "全景"
  | "中景"
  | "近景"
  | "特写"
  | "大特写"
  | "其他";

export interface Shot {
  id: string;
  order: number;
  sceneType: ShotType;
  description: string;
  dialogue: string;
  duration: number;
  notes: string;
  createdAt: number;
}

export interface Project {
  id: string;
  title: string;
  targetDuration: number;
  shots: Shot[];
  createdAt: number;
  updatedAt: number;
}

export const SHOT_TYPES: ShotType[] = [
  "大远景",
  "远景",
  "全景",
  "中景",
  "近景",
  "特写",
  "大特写",
  "其他",
];

export const SCENE_TYPE_COLORS: Record<ShotType, string> = {
  "大远景": "#3B82F6",
  "远景": "#10B981",
  "全景": "#8B5CF6",
  "中景": "#F59E0B",
  "近景": "#EC4899",
  "特写": "#EF4444",
  "大特写": "#DC2626",
  "其他": "#6B7280",
};
