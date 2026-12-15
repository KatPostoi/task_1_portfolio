import { PROJECTS, PROJECT_ORDER, type ProjectId } from '../../../data/projects';

export type WorkTimelineYear = {
  value: string;
  x: number;
};

type WorkTimelineEvent = {
  projectId: ProjectId;
  x: number;
};

const eventPositions: Record<ProjectId, number> = {
  'nebons-007': 2.5, brrro: 22, logobook: 41, guideline: 60, logopediya: 84,
};

export const WORK_TIMELINE_EVENTS: readonly WorkTimelineEvent[] = PROJECT_ORDER.map(projectId => ({
  projectId, x: eventPositions[projectId],
}));

const yearPositions: Partial<Record<number, number>> = {
  2024: 6,
  2025: 43,
  2026: 80,
};

export const WORK_TIMELINE_YEARS: WorkTimelineYear[] = Array.from(
  new Set(WORK_TIMELINE_EVENTS.map(({ projectId }) => PROJECTS[projectId].year)),
).sort((a, b) => a - b).map((year) => {
  const x = yearPositions[year];
  if (x === undefined) throw new Error('Missing timeline position for year ' + year);
  return { value: String(year), x };
});
