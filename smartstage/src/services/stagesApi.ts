import { Stage } from '../types/stage';

const API_URL = 'http://localhost:3000';

export async function getStages(): Promise<Stage[]> {
  const response = await fetch(`${API_URL}/stages`);
  if (!response.ok) {
    throw new Error(`Erreur HTTP ${response.status} lors du chargement des stages`);
  }
  return response.json();
}

export async function getStageById(id: number): Promise<Stage> {
  const response = await fetch(`${API_URL}/stages/${id}`);
  if (!response.ok) {
    throw new Error(`Stage introuvable (HTTP ${response.status})`);
  }
  return response.json();
}