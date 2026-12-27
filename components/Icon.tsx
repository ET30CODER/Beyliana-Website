const paths = {
  car: 'M4 16v2.5M20 16v2.5M3 16h18v-4l-2-1-2-4.5H7L5 11l-2 1v4zM5.5 11h13M6.5 13.6h1.5M16 13.6h1.5',
  tiles: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  furniture: 'M5 11V8a2 2 0 012-2h10a2 2 0 012 2v3M3 12.5a2 2 0 014 0V14h10v-1.5a2 2 0 014 0V18H3zM5 18v2M19 18v2',
  machine: 'M3 18.5h10M4.5 15.5h7a1.5 1.5 0 010 3h-7a1.5 1.5 0 010-3zM5 15.5V11h5l1.5 4.500M10 11l5-6 4.500 5M19.500 10l-3.500 1 1 3.500h3.500z',
  phone: 'M8 3h8a1.500 1.500 0 011.500 1.500v15A1.500 1.500 0 0116 21H8a1.500 1.500 0 01-1.500-1.500v-15A1.500 1.500 0 018 3zM11 18h2',
  shirt: 'M9 4l-5 3 1.500 4L8 10v10h8V10l2.500 1L20 7l-5-3a3 3 0 01-6 0z',
  factory: 'M3 20V9l5 3V9l5 3V5h4l1 7h3v8zM7 16h2M12 16h2M17 16h1',
  bag: 'M5 8h14l1 12H4zM9 10V7a3 3 0 016 0v3',
  fridge: 'M7 3h10v18H7zM7 10h10M9.500 6v1.500M9.500 13v2.500',
  sun: 'M4 15l2-9h12l2 9zM5 10.500h14M10.500 6L10 15M13.500 6l.5 9M12 15v5M8.500 20h7',
  parts: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 14.500a2.500 2.500 0 100-5 2.500 2.500 0 000 5zM12 3v6.500M12 14.500V21M3 12h6.500M14.500 12H21',
  box: 'M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8',
} as const;

export type IconName = keyof typeof paths;

export default function Icon({ name, className = 'h-9 w-9' }: { name: IconName; className?: string }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" className={className}><path d={paths[name]} /></svg>;
}
