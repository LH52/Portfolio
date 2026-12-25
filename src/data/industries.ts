export type Industry = 'aerospace' | 'lighting' | 'games' | 'education' | 'grooming'

// The tabs of the editor on the landing screen. Aerospace first: it's the current job.
export const industries: {
  id: Industry
  tab: string
  where: string
  code: string
  control: string
}[] = [
  { id: 'aerospace', tab: 'Aerospace', where: 'Pratt & Whitney Canada, now', code: 'engine.throttle', control: 'Throttle' },
  { id: 'lighting', tab: 'Lighting', where: 'Union Light & Decor, 2026', code: 'lamp.brightness', control: 'Brightness' },
  { id: 'games', tab: 'Games', where: 'Ubisoft, 2025', code: 'controller.energy', control: 'Energy' },
  { id: 'education', tab: 'Education', where: 'Concordia University, 2025 to 2026', code: 'tree.searchSpeed', control: 'Search speed' },
  { id: 'grooming', tab: 'Barbershops', where: 'BarberHub, freelance', code: 'pole.speed', control: 'Speed' },
]
