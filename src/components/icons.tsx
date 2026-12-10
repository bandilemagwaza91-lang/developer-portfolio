const d = {
  code: 'M8 6l-6 6 6 6M16 6l6 6-6 6M14 4l-4 16', cap: 'M2 9l10-5 10 5-10 5zM6 11v6c3 3 9 3 12 0v-6',
  bulb: 'M9 18h6M10 22h4M8 14a6 6 0 1 1 8 0l-1 4H9z', rocket: 'M5 15l4 4M9 15c0-6 5-12 12-12 0 7-6 12-12 12z',
  sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
  check: 'M5 12l5 5 9-10', flask: 'M9 3h6M10 3v6L5 20h14L14 9V3', mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  download: 'M12 3v12M7 10l5 5 5-5M4 20h16', moon: 'M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11z', book: 'M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1zM12 6v14',
  github: 'M9 21v-3c-5 1-5-3-6-3M15 21v-7c3 0 5-2 5-6l-1-2V2l-4 2H9L5 2v4L4 8c0 4 2 6 5 6',
  linkedin: 'M5 10v10M5 5v.1M10 20V10M10 14c0-5 9-6 9 0v6',
}
export type IconName = keyof typeof d
export default function Icon({ n, size = 20 }: { n: IconName; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d[n]} /></svg>
}
