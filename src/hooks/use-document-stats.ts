import { useState, useEffect } from 'react'

export interface DocumentStats {
  words: number
  characters: number
  charactersNoSpaces: number
  paragraphs: number
  readingTime: number
  sentences: number
}

export function useDocumentStats(content: string): DocumentStats {
  const [stats, setStats] = useState<DocumentStats>({
    words: 0,
    characters: 0,
    charactersNoSpaces: 0,
    paragraphs: 0,
    readingTime: 0,
    sentences: 0
  })

  useEffect(() => {
    const calculateStats = (text: string): DocumentStats => {
      if (!text.trim()) {
        return {
          words: 0,
          characters: 0,
          charactersNoSpaces: 0,
          paragraphs: 0,
          readingTime: 0,
          sentences: 0
        }
      }

      // Remove markdown syntax for more accurate counting
      const cleanText = text
        .replace(/```[\s\S]*?```/g, '') // Remove code blocks
        .replace(/`[^`]*`/g, '') // Remove inline code
        .replace(/!\[.*?\]\(.*?\)/g, '') // Remove images
        .replace(/\[.*?\]\(.*?\)/g, '') // Remove links
        .replace(/[#*_~`]/g, '') // Remove markdown formatting
        .replace(/\n+/g, ' ') // Replace line breaks with spaces
        .trim()

      const characters = text.length
      const charactersNoSpaces = text.replace(/\s/g, '').length
      
      const words = cleanText
        .split(/\s+/)
        .filter(word => word.length > 0).length

      const paragraphs = text
        .split('\n\n')
        .filter(para => para.trim().length > 0).length

      const sentences = cleanText
        .split(/[.!?]+/)
        .filter(sentence => sentence.trim().length > 0).length

      // Average reading speed is 200-250 words per minute
      const readingTime = Math.ceil(words / 225)

      return {
        words,
        characters,
        charactersNoSpaces,
        paragraphs,
        readingTime,
        sentences
      }
    }

    setStats(calculateStats(content))
  }, [content])

  return stats
}