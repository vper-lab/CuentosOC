import { NextRequest, NextResponse } from 'next/server'
import type { StoryFormData, GeneratedStory } from '../../../types/story'
import { buildPrompt } from '../../../lib/story/prompt'
import { validateStoryForm } from '../../../lib/story/validations'

export async function POST(req: NextRequest) {
  try {
    const data = (await req.json()) as StoryFormData
    const errors = validateStoryForm(data)
    if (errors.length) {
      return NextResponse.json({ errors }, { status: 400 })
    }

    // En una versión real, se llamaría al modelo de generación aquí.
    const prompt = buildPrompt(data)
    // Mock: generar contenido simple basado en el prompt
    const story: GeneratedStory = {
      title: `Cuento generado: ${data.name} en ${data.scenario}`,
      content: `Había una vez ${data.name} en ${data.scenario}. ${prompt}`
    }
    return NextResponse.json(story)
  } catch (e) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
