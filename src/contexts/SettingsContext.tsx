import React, { createContext, useContext, useState } from 'react'
import { useKV } from '@github/spark/hooks'

interface EditorSettings {
  fontSize: number
  wordWrap: boolean
  showLineNumbers: boolean
  autoSave: boolean
}

interface LayoutSettings {
  layout: 'split' | 'editor' | 'preview'
  showToc: boolean
}

interface SettingsContextType {
  editorSettings: EditorSettings
  layoutSettings: LayoutSettings
  updateEditorSettings: (settings: Partial<EditorSettings>) => void
  updateLayoutSettings: (settings: Partial<LayoutSettings>) => void
}

const defaultEditorSettings: EditorSettings = {
  fontSize: 14,
  wordWrap: true,
  showLineNumbers: true,
  autoSave: true,
}

const defaultLayoutSettings: LayoutSettings = {
  layout: 'split',
  showToc: true,
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined)

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [editorSettings, setEditorSettings] = useKV('editor-settings', defaultEditorSettings)
  const [layoutSettings, setLayoutSettings] = useKV('layout-settings', defaultLayoutSettings)

  const updateEditorSettings = (newSettings: Partial<EditorSettings>) => {
    setEditorSettings(current => ({ ...current, ...newSettings }))
  }

  const updateLayoutSettings = (newSettings: Partial<LayoutSettings>) => {
    setLayoutSettings(current => ({ ...current, ...newSettings }))
  }

  return (
    <SettingsContext.Provider value={{
      editorSettings,
      layoutSettings,
      updateEditorSettings,
      updateLayoutSettings,
    }}>
      {children}
    </SettingsContext.Provider>
  )
}

export function useSettings() {
  const context = useContext(SettingsContext)
  if (context === undefined) {
    throw new Error('useSettings must be used within a SettingsProvider')
  }
  return context
}