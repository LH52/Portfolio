import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { addBooking, cancelBooking, isTaken, type Booking } from './bookings'
import './BarberHub.css'

const barbers = ['Sami', 'Nico', 'Andre']
const services = ['Haircut', 'Beard trim', 'Cut and beard']
const times = ['10:00', '10:45', '11:30', '13:00', '13:45', '14:30']

const start: Booking[] = [
  { id: 1, barber: 'Sami', time: '10:45', service: 'Haircut', client: 'Theo' },
  { id: 2, barber: 'Sami', time: '13:45', service: 'Beard trim', client: 'Malik' },
  { id: 3, barber: 'Nico', time: '10:00', service: 'Cut and beard', client: 'Owen' },
  { id: 4, barber: 'Andre', time: '14:30', service: 'Haircut', client: 'Luca' },
]

export default function BarberHub() {
  const [bookings, setBookings] = useState(start)
  const [barber, setBarber] = useState(barbers[0])
  const [service, setService] = useState(services[0])
  const [time, setTime] = useState('')
  const [message, setMessage] = useState('')
  const day = bookings.filter((b) => b.barber === barber)

  const book = () => {
    setBookings(addBooking(bookings, { barber, time, service, client: 'You', mine: true }))
    setMessage(`Booked with ${barber} at ${time}.`)
    setTime('')
  }

  const cancel = (booking: Booking) => {
    setBookings(cancelBooking(bookings, booking.id))
    setMessage(`${booking.time} is free again.`)
  }

  return (
    <div className="barber">
      <div className="phone">
        <p className="phone-title">Book a cut</p>

        <fieldset>
          <legend>Barber</legend>
          <div className="choices">
            {barbers.map((name) => (
              <label key={name}>
                <input type="radio" name="barber" checked={barber === name} onChange={() => { setBarber(name); setTime('') }} />
                <span>{name}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend>Service</legend>
          <div className="choices">
            {services.map((name) => (
              <label key={name}>
                <input type="radio" name="service" checked={service === name} onChange={() => setService(name)} />
                <span>{name}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend>Time</legend>
          <div className="choices choices-times">
            {times.map((slot) => (
              <label key={slot}>
                <input type="radio" name="time" checked={time === slot} disabled={isTaken(bookings, barber, slot)} onChange={() => setTime(slot)} />
                <span>{slot}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <button className="demo-button demo-button-solid" type="button" disabled={!time} onClick={book}>
          {time ? `Book ${time} with ${barber}` : 'Pick a time'}
        </button>
        <p className="phone-message" role="status">{message}</p>
      </div>

      <div className="schedule">
        <p className="schedule-title">{barber}'s day</p>
        <ul>
          {times.map((slot) => {
            const booking = day.find((b) => b.time === slot)
            return (
              <li key={slot}>
                <span className="schedule-time">{slot}</span>
                <AnimatePresence mode="popLayout" initial={false}>
                  {booking ? (
                    <motion.div
                      key={booking.id}
                      className={booking.mine ? 'appointment appointment-mine' : 'appointment'}
                      initial={{ opacity: 0, x: -60 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 40 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                    >
                      <span><strong>{booking.client}</strong><br />{booking.service}</span>
                      <button type="button" onClick={() => cancel(booking)} aria-label={`Cancel ${booking.client} at ${slot}`}>Cancel</button>
                    </motion.div>
                  ) : (
                    <motion.div key="free" className="appointment-free" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      Free
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
