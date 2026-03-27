import { StoryFormData } from "../../types/story";

// Centralized prompt builder for story generation
export const buildPrompt = (data: StoryFormData): string => {
  const { name, scenario, length, ageRange, moral } = data
  const tip = moral ? ` Moraleja: ${moral}.` : ''
  return `Escribe un cuento infantil en español para la edad ${ageRange} con el protagonista ${name} en ${scenario}.
Longitud: ${length}.${tip}`
}
