export type StoryLength = 'corto' | 'medio' | 'largo'
export type StoryAgeRange = '2-4' | '5-7' | '8-10' | '11-13'

export interface StoryFormData {
  name: string
  scenario: string
  length: StoryLength
  ageRange: StoryAgeRange
  moral?: string
}

export interface GeneratedStory {
  title: string
  content: string
}

export interface StoredStory extends GeneratedStory {
  id: string
  userId: string
  protagonistName: string
  scenario: string
  length: StoryLength
  ageRange: StoryAgeRange
  moral?: string
  createdAt: string
}
