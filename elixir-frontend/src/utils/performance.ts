// Performance monitoring utilities
interface PerformanceMetric {
  name: string;
  value: number;
  id: string;
  delta?: number;
}

interface AnalyticsEvent {
  name: string;
  value: number;
  id: string;
  timestamp: number;
  url: string;
  userAgent: string;
}

class PerformanceMonitor {
  private analytics: AnalyticsEvent[] = [];
  private isEnabled: boolean;

  constructor() {
    this.isEnabled = process.env.NODE_ENV === 'production';
    this.initWebVitals();
  }

  // Initialize Web Vitals monitoring
  private async initWebVitals() {
    if (!this.isEnabled || typeof window === 'undefined') return;

    try {
      // Dynamic import to avoid bundling in development
      const { getCLS, getFID, getFCP, getLCP, getTTFB } = await import('web-vitals');

      // Cumulative Layout Shift
      getCLS(this.sendToAnalytics.bind(this));
      
      // First Input Delay
      getFID(this.sendToAnalytics.bind(this));
      
      // First Contentful Paint
      getFCP(this.sendToAnalytics.bind(this));
      
      // Largest Contentful Paint
      getLCP(this.sendToAnalytics.bind(this));
      
      // Time to First Byte
      getTTFB(this.sendToAnalytics.bind(this));

      console.log('✅ Web Vitals monitoring initialized');
    } catch (error) {
      console.warn('⚠️ Web Vitals not available:', error);
    }
  }

  // Send metrics to analytics
  private sendToAnalytics(metric: PerformanceMetric) {
    const event: AnalyticsEvent = {
      name: metric.name,
      value: metric.value,
      id: metric.id,
      timestamp: Date.now(),
      url: window.location.href,
      userAgent: navigator.userAgent
    };

    this.analytics.push(event);

    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.log('📊 Performance Metric:', {
        name: metric.name,
        value: `${metric.value.toFixed(2)}ms`,
        rating: this.getRating(metric.name, metric.value)
      });
    }

    // Send to analytics service
    this.sendToService(event);

    // Store locally for debugging
    this.storeLocally(event);
  }

  // Get performance rating
  private getRating(name: string, value: number): 'good' | 'needs-improvement' | 'poor' {
    const thresholds = {
      CLS: { good: 0.1, poor: 0.25 },
      FID: { good: 100, poor: 300 },
      FCP: { good: 1800, poor: 3000 },
      LCP: { good: 2500, poor: 4000 },
      TTFB: { good: 800, poor: 1800 }
    };

    const threshold = thresholds[name as keyof typeof thresholds];
    if (!threshold) return 'good';

    if (value <= threshold.good) return 'good';
    if (value <= threshold.poor) return 'needs-improvement';
    return 'poor';
  }

  // Send to analytics service
  private async sendToService(event: AnalyticsEvent) {
    if (!this.isEnabled) return;

    try {
      // Send to Google Analytics 4
      if (typeof gtag !== 'undefined') {
        gtag('event', 'web_vital', {
          event_category: 'Performance',
          event_label: event.name,
          value: Math.round(event.value),
          custom_map: {
            metric_id: event.id,
            metric_value: event.value,
            metric_delta: event.value
          }
        });
      }

      // Send to custom analytics endpoint
      await fetch('/api/analytics/performance', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(event)
      }).catch(error => {
        console.warn('Failed to send performance data:', error);
      });

    } catch (error) {
      console.warn('Analytics service error:', error);
    }
  }

  // Store performance data locally
  private storeLocally(event: AnalyticsEvent) {
    try {
      const stored = JSON.parse(localStorage.getItem('performance_metrics') || '[]');
      stored.push(event);

      // Keep only last 50 metrics
      if (stored.length > 50) {
        stored.splice(0, stored.length - 50);
      }

      localStorage.setItem('performance_metrics', JSON.stringify(stored));
    } catch (error) {
      console.warn('Failed to store performance data locally:', error);
    }
  }

  // Manual performance tracking
  public trackCustomMetric(name: string, value: number, id?: string) {
    const metric: PerformanceMetric = {
      name,
      value,
      id: id || `${name}-${Date.now()}`
    };

    this.sendToAnalytics(metric);
  }

  // Track page load time
  public trackPageLoad() {
    if (typeof window === 'undefined') return;

    window.addEventListener('load', () => {
      const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      
      if (navigation) {
        this.trackCustomMetric('page_load_time', navigation.loadEventEnd - navigation.fetchStart);
        this.trackCustomMetric('dom_content_loaded', navigation.domContentLoadedEventEnd - navigation.fetchStart);
        this.trackCustomMetric('dom_interactive', navigation.domInteractive - navigation.fetchStart);
      }
    });
  }

  // Track resource loading
  public trackResourceLoading() {
    if (typeof window === 'undefined') return;

    const observer = new PerformanceObserver((list) => {
      list.getEntries().forEach((entry) => {
        if (entry.entryType === 'resource') {
          const resource = entry as PerformanceResourceTiming;
          
          // Track slow resources (> 1 second)
          if (resource.duration > 1000) {
            this.trackCustomMetric(
              'slow_resource',
              resource.duration,
              `${resource.name}-${Date.now()}`
            );
          }
        }
      });
    });

    observer.observe({ entryTypes: ['resource'] });
  }

  // Track React component render times
  public trackComponentRender(componentName: string, renderTime: number) {
    this.trackCustomMetric(`component_render_${componentName}`, renderTime);
  }

  // Track API response times
  public trackAPICall(endpoint: string, duration: number, status: number) {
    this.trackCustomMetric(`api_${endpoint.replace(/[^a-zA-Z0-9]/g, '_')}`, duration);
    
    // Track API errors
    if (status >= 400) {
      this.trackCustomMetric(`api_error_${status}`, 1);
    }
  }

  // Get performance summary
  public getPerformanceSummary() {
    const metrics = this.analytics.slice(-20); // Last 20 metrics
    
    const summary = {
      totalMetrics: metrics.length,
      averageValues: {} as Record<string, number>,
      ratings: {} as Record<string, { good: number; needsImprovement: number; poor: number }>
    };

    // Group by metric name
    const grouped = metrics.reduce((acc, metric) => {
      if (!acc[metric.name]) {
        acc[metric.name] = [];
      }
      acc[metric.name].push(metric.value);
      return acc;
    }, {} as Record<string, number[]>);

    // Calculate averages and ratings
    Object.entries(grouped).forEach(([name, values]) => {
      summary.averageValues[name] = values.reduce((sum, val) => sum + val, 0) / values.length;
      
      summary.ratings[name] = values.reduce((acc, value) => {
        const rating = this.getRating(name, value);
        acc[rating]++;
        return acc;
      }, { good: 0, needsImprovement: 0, poor: 0 });
    });

    return summary;
  }

  // Clear stored metrics
  public clearMetrics() {
    this.analytics = [];
    try {
      localStorage.removeItem('performance_metrics');
    } catch (error) {
      console.warn('Failed to clear stored metrics:', error);
    }
  }

  // Get stored metrics
  public getStoredMetrics(): AnalyticsEvent[] {
    try {
      return JSON.parse(localStorage.getItem('performance_metrics') || '[]');
    } catch (error) {
      console.warn('Failed to retrieve stored metrics:', error);
      return [];
    }
  }
}

// React hook for performance monitoring
export const usePerformanceMonitor = () => {
  const monitor = new PerformanceMonitor();

  const trackRender = (componentName: string) => {
    const startTime = performance.now();
    
    return () => {
      const endTime = performance.now();
      monitor.trackComponentRender(componentName, endTime - startTime);
    };
  };

  const trackAsyncOperation = async <T>(
    operationName: string,
    operation: () => Promise<T>
  ): Promise<T> => {
    const startTime = performance.now();
    
    try {
      const result = await operation();
      const endTime = performance.now();
      monitor.trackCustomMetric(operationName, endTime - startTime);
      return result;
    } catch (error) {
      const endTime = performance.now();
      monitor.trackCustomMetric(`${operationName}_error`, endTime - startTime);
      throw error;
    }
  };

  return {
    trackRender,
    trackAsyncOperation,
    trackCustomMetric: monitor.trackCustomMetric.bind(monitor),
    getPerformanceSummary: monitor.getPerformanceSummary.bind(monitor),
    clearMetrics: monitor.clearMetrics.bind(monitor)
  };
};

// Higher-order component for performance tracking
export const withPerformanceTracking = <P extends object>(
  Component: React.ComponentType<P>,
  componentName?: string
) => {
  const WrappedComponent = (props: P) => {
    const { trackRender } = usePerformanceMonitor();
    const name = componentName || Component.displayName || Component.name || 'Unknown';
    
    React.useEffect(() => {
      const endTracking = trackRender(name);
      return endTracking;
    }, []);

    return <Component {...props} />;
  };

  WrappedComponent.displayName = `withPerformanceTracking(${Component.displayName || Component.name})`;
  
  return WrappedComponent;
};

// Create singleton instance
export const performanceMonitor = new PerformanceMonitor();

// Initialize monitoring
if (typeof window !== 'undefined') {
  performanceMonitor.trackPageLoad();
  performanceMonitor.trackResourceLoading();
}

export default performanceMonitor;