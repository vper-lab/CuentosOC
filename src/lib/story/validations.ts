import { StoryFormData } from "../../types/story";

export const validateStoryForm = (data: StoryFormData): string[] => {
  const errors: string[] = []
  if (!data.name?.trim()) errors.push("El nombre del protagonista es obligatorio")
  if (!data.scenario?.trim()) errors.push("El escenario es obligatorio")
  if (!data.length) errors.push("La longitud es obligatoria")
  if (!data.ageRange) errors.push("El rango de edad es obligatorio")
  return errors
}
