export type Booking = {
  id: number
  barber: string
  time: string
  service: string
  client: string
  mine?: boolean
}

export const isTaken = (all: Booking[], barber: string, time: string) =>
  all.some((b) => b.barber === barber && b.time === time)

// Two people can tap the same slot, so check again before saving.
export function addBooking(all: Booking[], request: Omit<Booking, 'id'>) {
  if (isTaken(all, request.barber, request.time)) return all
  const id = Math.max(0, ...all.map((b) => b.id)) + 1
  return [...all, { ...request, id }]
}

export const cancelBooking = (all: Booking[], id: number) => all.filter((b) => b.id !== id)
