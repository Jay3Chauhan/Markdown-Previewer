import { useKV } from '@github/spark/hooks'

export interface RecentFile {
  id: string
  name: string
  content: string
  lastModified: number
  preview: string
}

export function useRecentFiles() {
  const [recentFiles, setRecentFiles] = useKV<RecentFile[]>('recent-files', [])

  const addRecentFile = (name: string, content: string) => {
    const id = Date.now().toString()
    const preview = content.slice(0, 100).replace(/\n/g, ' ').trim()
    
    const newFile: RecentFile = {
      id,
      name: name || 'Untitled Document',
      content,
      lastModified: Date.now(),
      preview: preview || 'Empty document'
    }

    setRecentFiles(current => {
      // Remove any existing file with the same name
      const filtered = current.filter(file => file.name !== name)
      // Add new file to beginning and limit to 10 files
      return [newFile, ...filtered].slice(0, 10)
    })
  }

  const loadRecentFile = (file: RecentFile) => {
    // Update the last modified time
    setRecentFiles(current =>
      current.map(f =>
        f.id === file.id
          ? { ...f, lastModified: Date.now() }
          : f
      )
    )
    return file.content
  }

  const removeRecentFile = (id: string) => {
    setRecentFiles(current => current.filter(file => file.id !== id))
  }

  const clearRecentFiles = () => {
    setRecentFiles([])
  }

  return {
    recentFiles,
    addRecentFile,
    loadRecentFile,
    removeRecentFile,
    clearRecentFiles
  }
}