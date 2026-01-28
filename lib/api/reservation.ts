import { apiFetch } from "./client"
import {
  CreateReservationRequest,
  CreateReservationResponse,
} from "@/lib/types/reservation"

export function createReservation(
  payload: CreateReservationRequest,
  token: string
) {
  return apiFetch<CreateReservationResponse>(
    "/reservations",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    }
  )
}
