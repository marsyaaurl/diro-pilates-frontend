import { apiFetch } from "./client"
import { Court } from "@/lib/types/court"

export function getAvailableCourts(
  date: string,
  timeslotId: string
) {
  return apiFetch<Court[]>(
    `/courts?date=${date}&timeslot_id=${timeslotId}`
  )
}
