"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { apiRequest } from "../../../lib/api";
import SeatSelector from "../../../components/SeatSelector";

export default function SeatsPage() {
  const [seats, setSeats] = useState([]);
  const params = useParams();
  const eventId = params.eventId;

  useEffect(() => {
    const token = localStorage.getItem("token") || undefined;
    apiRequest(`/seats/event/${eventId}`, "GET", undefined, token).then(setSeats);
  }, [eventId]);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Select Seats</h2>
      <SeatSelector seats={seats} />
    </div>
  );
}
