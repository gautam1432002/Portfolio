import { useEffect, useState } from 'react';
import { portfolioConfig } from '../data/portfolioConfig';

/**
 * Formats current time in Indore, India (IST / Asia/Kolkata) as "HH:MM:SS AM/PM IST".
 */
export function formatISTTime(date = new Date()) {
  try {
    return (
      new Intl.DateTimeFormat('en-IN', {
        timeZone: portfolioConfig.profile.timezone || 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      })
        .format(date)
        .toUpperCase() + ` ${portfolioConfig.profile.timezoneLabel}`
    );
  } catch {
    return `${date.toTimeString().slice(0, 8)} IST`;
  }
}

/**
 * React hook returning a live ticking IST clock string.
 */
export function useISTClock() {
  const [time, setTime] = useState(() => formatISTTime());

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(formatISTTime());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}
