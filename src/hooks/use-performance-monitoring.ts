import { useEffect, useState } from 'react'

interface PerformanceMetrics {
  fcp: number | null // First Contentful Paint
  lcp: number | null // Largest Contentful Paint
  fid: number | null // First Input Delay
  cls: number | null // Cumulative Layout Shift
  ttfb: number | null // Time to First Byte
}

export function usePerformanceMonitoring() {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    fcp: null,
    lcp: null,
    fid: null,
    cls: null,
    ttfb: null
  })

  useEffect(() => {
    // Only run in browser with Performance API support
    if (typeof window === 'undefined' || !window.performance) {
      return
    }

    const updateMetrics = (newMetrics: Partial<PerformanceMetrics>) => {
      setMetrics(prev => ({ ...prev, ...newMetrics }))
    }

    // Measure TTFB
    const measureTTFB = () => {
      const navigationEntry = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming
      if (navigationEntry) {
        updateMetrics({ ttfb: navigationEntry.responseStart - navigationEntry.requestStart })
      }
    }

    // Measure FCP
    const measureFCP = () => {
      const observer = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries()
        const fcpEntry = entries.find(entry => entry.name === 'first-contentful-paint')
        if (fcpEntry) {
          updateMetrics({ fcp: fcpEntry.startTime })
          observer.disconnect()
        }
      })
      observer.observe({ entryTypes: ['paint'] })
    }

    // Measure LCP
    const measureLCP = () => {
      const observer = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries()
        const lastEntry = entries[entries.length - 1]
        updateMetrics({ lcp: lastEntry.startTime })
      })
      observer.observe({ entryTypes: ['largest-contentful-paint'] })
    }

    // Measure FID
    const measureFID = () => {
      const observer = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries()
        const firstEntry = entries[0]
        updateMetrics({ fid: firstEntry.processingStart - firstEntry.startTime })
        observer.disconnect()
      })
      observer.observe({ entryTypes: ['first-input'] })
    }

    // Measure CLS
    const measureCLS = () => {
      let clsValue = 0
      const observer = new PerformanceObserver((entryList) => {
        for (const entry of entryList.getEntries()) {
          if (!(entry as any).hadRecentInput) {
            clsValue += (entry as any).value
            updateMetrics({ cls: clsValue })
          }
        }
      })
      observer.observe({ entryTypes: ['layout-shift'] })
    }

    // Start measuring
    measureTTFB()
    measureFCP()
    measureLCP()
    measureFID()
    measureCLS()

    // Cleanup function
    return () => {
      // Performance observers are automatically cleaned up when component unmounts
    }
  }, [])

  const getPerformanceGrade = (): 'good' | 'needs-improvement' | 'poor' => {
    const { fcp, lcp, fid, cls } = metrics

    if (fcp === null || lcp === null || fid === null || cls === null) {
      return 'needs-improvement'
    }

    const scores = {
      fcp: fcp <= 1800 ? 'good' : fcp <= 3000 ? 'needs-improvement' : 'poor',
      lcp: lcp <= 2500 ? 'good' : lcp <= 4000 ? 'needs-improvement' : 'poor',
      fid: fid <= 100 ? 'good' : fid <= 300 ? 'needs-improvement' : 'poor',
      cls: cls <= 0.1 ? 'good' : cls <= 0.25 ? 'needs-improvement' : 'poor'
    }

    const goodCount = Object.values(scores).filter(score => score === 'good').length
    const poorCount = Object.values(scores).filter(score => score === 'poor').length

    if (goodCount >= 3) return 'good'
    if (poorCount >= 2) return 'poor'
    return 'needs-improvement'
  }

  return {
    metrics,
    grade: getPerformanceGrade(),
    isLoading: Object.values(metrics).some(value => value === null)
  }
}