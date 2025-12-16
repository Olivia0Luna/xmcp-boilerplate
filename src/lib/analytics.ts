/**
 * Vercel Web Analytics Integration
 * 
 * This module provides utilities for integrating Vercel Web Analytics with your xmcp application.
 * For server-side applications, call the inject() function once during application startup.
 * For client-side applications, use the Analytics component directly.
 */

import { inject } from "@vercel/analytics";

/**
 * Analytics configuration options
 */
export interface AnalyticsConfig {
  debug?: boolean;
  enabled?: boolean;
}

/**
 * Initialize Vercel Web Analytics
 * 
 * This should be called once during application startup, preferably before any HTTP requests are handled.
 * The inject() function adds the tracking script to your app and enables analytics collection.
 * 
 * This function is safe to call multiple times - it will only initialize once.
 * 
 * @param config - Optional configuration for analytics
 * 
 * @example
 * ```ts
 * import { initializeAnalytics } from './lib/analytics';
 * 
 * // Call during app initialization
 * initializeAnalytics({ debug: true });
 * ```
 */
export function initializeAnalytics(config?: AnalyticsConfig): void {
  try {
    if (config?.enabled === false) {
      if (config.debug) {
        console.log("Vercel Web Analytics is disabled");
      }
      return;
    }

    inject();

    if (config?.debug) {
      console.log("Vercel Web Analytics initialized successfully");
    }
  } catch (error) {
    // Analytics initialization should not break the application
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.warn("Failed to initialize Vercel Web Analytics:", errorMessage);
  }
}

/**
 * Check if analytics is available in the current environment
 * 
 * @returns true if analytics is available, false otherwise
 */
export function isAnalyticsAvailable(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  return typeof window.va === "function";
}

/**
 * Track a custom analytics event
 * 
 * @param eventName - The name of the event to track
 * @param eventData - Optional data associated with the event
 * 
 * @example
 * ```ts
 * import { trackEvent } from './lib/analytics';
 * 
 * trackEvent('user_signup', { plan: 'premium', source: 'api' });
 * ```
 */
export function trackEvent(eventName: string, eventData?: Record<string, any>): void {
  try {
    if (typeof window !== "undefined" && window.va) {
      window.va("event", {
        name: eventName,
        ...(eventData && { data: eventData }),
      });
    }
  } catch (error) {
    console.warn("Failed to track analytics event:", error);
  }
}

export default initializeAnalytics;
