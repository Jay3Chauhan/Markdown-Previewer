import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { useRecentFiles, type RecentFile } from '@/hooks/use-recent-files'
import { Clock, File, Trash, FolderOpen } from '@phosphor-icons/react'
import { toast } from 'sonner'

interface RecentFilesDialogProps {
  onLoadFile: (content: string) => void
}

export function RecentFilesDialog({ onLoadFile }: RecentFilesDialogProps) {
  const [open, setOpen] = useState(false)
  const { recentFiles, loadRecentFile, removeRecentFile, clearRecentFiles } = useRecentFiles()

  const handleLoadFile = (file: RecentFile) => {
    const content = loadRecentFile(file)
    onLoadFile(content)
    setOpen(false)
    toast.success(`Loaded "${file.name}"`)
  }

  const handleRemoveFile = (e: React.MouseEvent, id: string) => {
    e.stopPropagation()
    removeRecentFile(id)
    toast.success('File removed from recent files')
  }

  const handleClearAll = () => {
    clearRecentFiles()
    toast.success('Recent files cleared')
  }

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60)

    if (diffInHours < 1) {
      return 'Just now'
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)} hour${Math.floor(diffInHours) !== 1 ? 's' : ''} ago`
    } else if (diffInHours < 24 * 7) {
      return `${Math.floor(diffInHours / 24)} day${Math.floor(diffInHours / 24) !== 1 ? 's' : ''} ago`
    } else {
      return date.toLocaleDateString()
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Clock size={16} className="mr-2" />
          Recent Files
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[70vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FolderOpen size={20} />
            Recent Files
          </DialogTitle>
          <DialogDescription>
            Quickly access your recently edited documents
          </DialogDescription>
        </DialogHeader>

        {recentFiles.length > 0 ? (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <p className="text-sm text-muted-foreground">
                {recentFiles.length} recent file{recentFiles.length !== 1 ? 's' : ''}
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={handleClearAll}
              >
                Clear All
              </Button>
            </div>

            <ScrollArea className="h-[400px]">
              <div className="space-y-2 pr-4">
                {recentFiles.map((file, index) => (
                  <motion.div
                    key={file.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="border rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer group"
                    onClick={() => handleLoadFile(file)}
                  >
                    <div className="flex items-start gap-3">
                      <File size={20} className="text-primary mt-1 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start">
                          <h3 className="font-medium group-hover:text-primary transition-colors truncate">
                            {file.name}
                          </h3>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="opacity-0 group-hover:opacity-100 transition-opacity -mr-2 -mt-1"
                            onClick={(e) => handleRemoveFile(e, file.id)}
                          >
                            <Trash size={14} />
                          </Button>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                          {file.preview}
                        </p>
                        <p className="text-xs text-muted-foreground mt-2">
                          Last modified {formatDate(file.lastModified)}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </ScrollArea>
          </div>
        ) : (
          <div className="text-center py-12 text-muted-foreground">
            <Clock size={48} className="mx-auto mb-4 opacity-50" />
            <p className="text-lg mb-2">No recent files</p>
            <p className="text-sm">Files you save will appear here for quick access</p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}