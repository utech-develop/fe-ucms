import { reservationSelection } from "../api/reservation.server";
import { ReservationRequest } from "./reservation-pages";
export async function RequestPage({ params }: { params: Record<string, string | string[] | undefined> }) {
  return <ReservationRequest trip={await reservationSelection(params)} />;
}
