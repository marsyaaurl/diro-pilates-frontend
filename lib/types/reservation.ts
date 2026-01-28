export interface CreateReservationRequest {
  date: string
  timeslot_id: string
  court_id: string
}

export interface CreateReservationResponse {
  reservation_id: string
  status: string
  total_price: number
}
