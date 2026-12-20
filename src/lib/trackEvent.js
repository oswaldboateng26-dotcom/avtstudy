import { base44 } from "@/api/base44Client";

/** Where the cookie banner saves the visitor's choice. One store, read here. */
export const ANALYTICS_CHOICE_KEY = "avt-analytics-choice";

/** True only after the visitor has explicitly accepted optional analytics. */
export function analyticsConsentGranted() {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(ANALYTICS_CHOICE_KEY) === "granted";
  } catch {
    return false;
  }
}

/**
 * One platform analytics event, under the exact name the marketing KPI reads.
 *
 * The choice is read at send time, so nothing optional is emitted before an
 * explicit accept and a later decline stops it. Property values are strings,
 * numbers, booleans or null — never personal details.
 */
export function trackEvent(eventName, properties) {
  if (!analyticsConsentGranted()) return;
  base44.analytics.track({ eventName, properties });
}