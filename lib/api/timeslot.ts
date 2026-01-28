import { apiFetch } from "./client"
import { Timeslot } from "@/lib/types/timeslot"

export function getTimeslots(date: string) {
  return apiFetch<Timeslot[]>(
    `/timeslots?date=${date}`
  )
}
