import React from 'react'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { useDocumentStats } from '@/hooks/use-document-stats'
import { Clock, FileText, Hash, Type, Eye, BookOpen } from '@phosphor-icons/react'

interface DocumentStatsProps {
  content: string
  className?: string
}

export function DocumentStats({ content, className = '' }: DocumentStatsProps) {
  const stats = useDocumentStats(content)

  const statsItems = [
    {
      icon: Type,
      label: 'Words',
      value: stats.words.toLocaleString(),
      color: 'text-blue-600 dark:text-blue-400'
    },
    {
      icon: FileText,
      label: 'Characters',
      value: stats.characters.toLocaleString(),
      color: 'text-green-600 dark:text-green-400'
    },
    {
      icon: Hash,
      label: 'Paragraphs',
      value: stats.paragraphs.toLocaleString(),
      color: 'text-purple-600 dark:text-purple-400'
    },
    {
      icon: Eye,
      label: 'Sentences',
      value: stats.sentences.toLocaleString(),
      color: 'text-orange-600 dark:text-orange-400'
    },
    {
      icon: Clock,
      label: 'Reading time',
      value: `${stats.readingTime} min`,
      color: 'text-red-600 dark:text-red-400'
    },
    {
      icon: BookOpen,
      label: 'No spaces',
      value: stats.charactersNoSpaces.toLocaleString(),
      color: 'text-indigo-600 dark:text-indigo-400'
    }
  ]

  return (
    <Card className={`p-4 ${className}`}>
      <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
        <FileText size={16} />
        Document Statistics
      </h3>
      
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        {statsItems.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="flex items-center gap-2 p-2 rounded-lg hover:bg-muted/50 transition-colors"
          >
            <item.icon size={16} className={item.color} />
            <div className="flex-1 min-w-0">
              <div className="text-xs text-muted-foreground">{item.label}</div>
              <div className="text-sm font-medium">{item.value}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </Card>
  )
}