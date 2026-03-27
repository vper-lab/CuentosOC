"use client";
import React, { useState } from 'react'
import { StoryFormData, GeneratedStory } from '../types/story'

const StoryForm: React.FC<{ onGenerated?: (s: GeneratedStory) => void }>= ({ onGenerated }) => {
  const [form, setForm] = useState<StoryFormData>({
    name: '',
    scenario: '',
    length: 'medio',
    ageRange: '5-7',
    moral: ''
  } as any)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: value } as any)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/generate-story', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      if (!res.ok) {
        const err = await res.json()
        setError((err?.errors?.[0] ?? 'Error al generar') as string)
        setLoading(false)
        return
      }
      const data = (await res.json()) as GeneratedStory
      onGenerated?.(data)
      setLoading(false)
    } catch (err) {
      setError('Error de red')
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <div>
        <label>Protagonista</label>
        <input name="name" value={form.name} onChange={handleChange} />
      </div>
      <div>
        <label>Escenario</label>
        <input name="scenario" value={form.scenario} onChange={handleChange} />
      </div>
      <div>
        <label>Longitud</label>
        <select name="length" value={form.length} onChange={handleChange}>
          <option value="corto">Corto</option>
          <option value="medio">Medio</option>
          <option value="largo">Largo</option>
        </select>
      </div>
      <div>
        <label>Rango de edad</label>
        <select name="ageRange" value={form.ageRange} onChange={handleChange}>
          <option value="2-4">2-4</option>
          <option value="5-7">5-7</option>
          <option value="8-10">8-10</option>
          <option value="11-13">11-13</option>
        </select>
      </div>
      <div>
        <label>Moraleja (opcional)</label>
        <input name="moral" value={form.moral} onChange={handleChange} />
      </div>
      <button type="submit" disabled={loading}>{loading ? 'Creando...' : 'Crear cuento'}</button>
      {error && <div className="text-red-600">{error}</div>}
    </form>
  )
}

export default StoryForm
