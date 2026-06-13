import html2canvas from "html2canvas";
import type { Shot, Project } from "../types";
import { formatDuration } from "./timeUtils";

export const exportAsImage = async (element: HTMLElement, filename: string): Promise<void> => {
  const canvas = await html2canvas(element, {
    backgroundColor: "#ffffff",
    scale: 2,
    useCORS: true,
    logging: false,
  });

  const link = document.createElement("a");
  link.download = `${filename}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
};

export const triggerPrint = (): void => {
  window.print();
};

export const generatePrintContent = (project: Project): string => {
  const totalDuration = formatDuration(
    project.shots.reduce((sum, shot) => sum + shot.duration, 0)
  );

  const shotsHtml = project.shots
    .map(
      (shot: Shot, index: number) => `
        <tr style="border-bottom: 1px solid #ccc;">
          <td style="padding: 8px; text-align: center; font-weight: bold;">${index + 1}</td>
          <td style="padding: 8px; text-align: center;">${shot.sceneType}</td>
          <td style="padding: 8px;">${shot.description || "-"}</td>
          <td style="padding: 8px;">${shot.dialogue || "-"}</td>
          <td style="padding: 8px; text-align: center; font-family: monospace;">${shot.duration}s</td>
          <td style="padding: 8px;">${shot.notes || "-"}</td>
        </tr>
      `
    )
    .join("");

  return `
    <div style="font-family: 'Microsoft YaHei', sans-serif; padding: 20px; color: #000;">
      <h1 style="text-align: center; margin-bottom: 10px; font-size: 24px;">${project.title}</h1>
      <div style="text-align: center; margin-bottom: 20px; color: #666;">
        <span>目标时长: ${formatDuration(project.targetDuration)}</span>
        <span style="margin: 0 10px;">|</span>
        <span>总时长: ${totalDuration}</span>
        <span style="margin: 0 10px;">|</span>
        <span>镜头数: ${project.shots.length}</span>
      </div>
      <table style="width: 100%; border-collapse: collapse; font-size: 12px;">
        <thead>
          <tr style="background-color: #f5f5f5; border-bottom: 2px solid #333;">
            <th style="padding: 10px; width: 50px;">镜头</th>
            <th style="padding: 10px; width: 80px;">景别</th>
            <th style="padding: 10px; width: 30%;">画面描述</th>
            <th style="padding: 10px; width: 25%;">台词</th>
            <th style="padding: 10px; width: 60px;">时长</th>
            <th style="padding: 10px;">备注</th>
          </tr>
        </thead>
        <tbody>
          ${shotsHtml}
        </tbody>
      </table>
    </div>
  `;
};
