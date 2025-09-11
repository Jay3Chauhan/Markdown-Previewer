import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { DocumentStats } from '@/components/DocumentStats'
import { Badge } from '@/components/ui/badge'
import { X, BarChart, Sparkle, FileText, Clock } from '@phosphor-icons/react'
import { useDocumentStats } from '@/hooks/use-document-stats'

interface SidebarProps {
  content: string
  isOpen: boolean
  onClose: () => void
}

export function Sidebar({ content, isOpen, onClose }: SidebarProps) {
  const stats = useDocumentStats(content)

  const readabilityScore = () => {
    // Simple readability calculation based on average sentence length
    const avgWordsPerSentence = stats.sentences > 0 ? stats.words / stats.sentences : 0
    if (avgWordsPerSentence < 15) return { score: 'Excellent', color: 'bg-green-500' }
    if (avgWordsPerSentence < 20) return { score: 'Good', color: 'bg-blue-500' }
    if (avgWordsPerSentence < 25) return { score: 'Fair', color: 'bg-yellow-500' }
    return { score: 'Difficult', color: 'bg-red-500' }
  }

  const insights = [
    {
      icon: FileText,
      title: 'Document Type',
      value: content.includes('# ') ? 'Article/Blog' : 'Notes',
      description: 'Based on heading structure'
    },
    {
      icon: Clock,
      title: 'Reading Level',
      value: readabilityScore().score,
      description: 'Based on sentence complexity',
      badge: readabilityScore().color
    },
    {
      icon: BarChart,
      title: 'Content Density',
      value: stats.words > 1000 ? 'High' : stats.words > 500 ? 'Medium' : 'Low',
      description: 'Word count analysis'
    },
    {
      icon: Sparkle,
      title: 'Engagement',
      value: content.includes('?') || content.includes('!') ? 'Interactive' : 'Informative',
      description: 'Based on punctuation patterns'
    }
  ]

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/20 z-40 lg:hidden"
            onClick={onClose}
          />
          
          {/* Sidebar */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-80 bg-background border-l z-50 lg:relative lg:w-72"
          >
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="font-semibold flex items-center gap-2">
                <BarChart size={18} />
                Document Insights
              </h2>
              <Button variant="ghost" size="sm" onClick={onClose}>
                <X size={16} />
              </Button>
            </div>

            <ScrollArea className="h-[calc(100vh-5rem)]">
              <div className="p-4 space-y-4">
                {/* Document Statistics */}
                <DocumentStats content={content} />

                {/* Quick Insights */}
                <Card className="p-4">
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <Sparkle size={16} />
                    Quick Insights
                  </h3>
                  <div className="space-y-3">
                    {insights.map((insight) => (
                      <div key={insight.title} className="flex items-start gap-3">
                        <insight.icon size={16} className="text-primary mt-1 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium">{insight.title}</span>
                            {insight.badge && (
                              <div className={`w-2 h-2 rounded-full ${insight.badge}`} />
                            )}
                          </div>
                          <div className="text-sm text-muted-foreground">{insight.value}</div>
                          <div className="text-xs text-muted-foreground mt-1">
                            {insight.description}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Writing Progress */}
                <Card className="p-4">
                  <h3 className="font-semibold mb-3">Writing Progress</h3>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Word Count</span>
                        <span>{stats.words}/1000</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full transition-all duration-300"
                          style={{ width: `${Math.min(100, (stats.words / 1000) * 100)}%` }}
                        />
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Reading Time</span>
                        <span>{stats.readingTime} min</span>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {stats.readingTime < 5 ? 'Quick read' : stats.readingTime < 10 ? 'Medium read' : 'Long read'}
                      </div>
                    </div>
                  </div>
                </Card>

                {/* Content Structure */}
                <Card className="p-4">
                  <h3 className="font-semibold mb-3">Content Structure</h3>
                  <div className="space-y-2">
                    {content.match(/^#{1,6}\s+.*$/gm)?.slice(0, 10).map((heading, index) => {
                      const level = heading.match(/^#{1,6}/)?.[0].length || 1
                      const text = heading.replace(/^#{1,6}\s+/, '')
                      return (
                        <div
                          key={index}
                          className="flex items-center gap-2 text-sm"
                          style={{ paddingLeft: `${(level - 1) * 12}px` }}
                        >
                          <Badge variant="outline" className="w-6 h-6 p-0 flex items-center justify-center text-xs">
                            H{level}
                          </Badge>
                          <span className="truncate">{text}</span>
                        </div>
                      )
                    })}
                    {!content.includes('#') && (
                      <p className="text-sm text-muted-foreground">
                        No headings found. Consider adding structure with # headings.
                      </p>
                    )}
                  </div>
                </Card>

                {/* Writing Tips */}
                <Card className="p-4">
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <Sparkle size={16} />
                    Writing Tips
                  </h3>
                  <div className="space-y-2 text-sm">
                    {stats.words < 300 && (
                      <div className="p-2 bg-blue-50 dark:bg-blue-950/30 rounded text-blue-700 dark:text-blue-300">
                        Consider expanding your content for better engagement
                      </div>
                    )}
                    {!content.includes('##') && content.includes('#') && (
                      <div className="p-2 bg-yellow-50 dark:bg-yellow-950/30 rounded text-yellow-700 dark:text-yellow-300">
                        Add subheadings to improve structure
                      </div>
                    )}
                    {stats.sentences > 0 && stats.words / stats.sentences > 25 && (
                      <div className="p-2 bg-orange-50 dark:bg-orange-950/30 rounded text-orange-700 dark:text-orange-300">
                        Consider shorter sentences for better readability
                      </div>
                    )}
                    {!content.includes('[') && (
                      <div className="p-2 bg-green-50 dark:bg-green-950/30 rounded text-green-700 dark:text-green-300">
                        Add links to external resources to enhance value
                      </div>
                    )}
                  </div>
                </Card>
              </div>
            </ScrollArea>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}