import { PROJECTS, type ProjectId } from '../../../data/projects';

export type WorkTimelineYear = {
  value: string;
  x: number;
};

type WorkTimelineEvent = {
  projectId: ProjectId;
  x: number;
};

export const WORK_TIMELINE_EVENTS = [
  { projectId: 'nebons-007', x: 2.5 },
  { projectId: 'brrro', x: 22 },
  { projectId: 'logobook', x: 41 },
  { projectId: 'brandbook', x: 60 },
  { projectId: 'logopediya', x: 79 },
] as const satisfies readonly WorkTimelineEvent[];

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
