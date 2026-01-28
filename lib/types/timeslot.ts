export interface Timeslot {
  id: string
  start_time: string
  end_time: string
  capacity: number
  booked: number
  available_seats: number
}
