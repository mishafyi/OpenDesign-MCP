"use client"

import { useSyncExternalStore } from "react"

/** The longest delay setTimeout takes, 2^31 - 1 ms (about 24.8 days). */
const MAX_TIMEOUT = 2 ** 31 - 1

/**
 * Calls `onChange` when the next local year starts, so a page left open
 * across New Year prints the new one. A wait longer than setTimeout allows
 * is cut short and the timer set again.
 */
function subscribeToNewYear(onChange: () => void) {
  let timer: ReturnType<typeof setTimeout> | undefined
  const arm = () => {
    const now = new Date()
    const nextYear = new Date(now.getFullYear() + 1, 0, 1)
    timer = setTimeout(
      () => {
        onChange()
        arm()
      },
      Math.min(nextYear.getTime() - now.getTime(), MAX_TIMEOUT)
    )
  }
  arm()
  return () => clearTimeout(timer)
}

/**
 * The current year, read in the browser: Next.js refuses a read of the clock
 * while it prerenders a page, so the server renders no year and the browser
 * fills in the current one.
 */
export function CurrentYear() {
  return useSyncExternalStore(
    subscribeToNewYear,
    () => new Date().getFullYear(),
    () => null
  )
}
