import { stages } from '../data/stages';

export async function getStages() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(stages), 800);
  });
}

export async function getStageById(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(stages.find((s) => s.id === Number(id)) ?? null);
    }, 500);
  });
}