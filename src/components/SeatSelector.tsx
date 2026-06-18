"use client";
import { useState } from "react";
import { apiRequest } from "../lib/api";
import { useParams } from "next/navigation";

export default function SeatSelector({ seats }: { seats: any[] }) {
  const [selectedSeat, setSelectedSeat] = useState<number | null>(null);
  const params = useParams();
  const eventId = params.eventId; 

  function handleSelect(seatId: number) {
    setSelectedSeat(seatId);
    alert(`Seat ${seatId} selected!`);
  }

  async function handleBook() {
    if (!selectedSeat) {
      alert("Please select a seat first!");
      return;
    }

    const token = localStorage.getItem("token") || undefined;
    const userId = localStorage.getItem("userId"); 

    const bookingBody = {
      user: { id: Number(userId) },
      event: { id: Number(eventId) },
      seat: { id: selectedSeat },
      paid: false,
    };

    try {
      const booking = await apiRequest("/bookings", "POST", bookingBody, token);
      alert("Booking successful!");
      console.log("Booking saved:", booking);
    } catch (error) {
      alert("Booking failed!");
      console.error(error);
    }
  }

  return (
    <div>
      <div className="grid grid-cols-5 gap-2">
        {seats.map((seat: any) => (
          <button
            key={seat.id}
            disabled={!seat.available}
            onClick={() => handleSelect(seat.id)}
            className={`p-4 rounded ${
              seat.available
                ? "bg-green-500 text-white"
                : "bg-gray-400 text-black cursor-not-allowed"
            } ${selectedSeat === seat.id ? "ring-4 ring-yellow-400" : ""}`}
          >
            {seat.seatNumber}
          </button>
        ))}
      </div>

      {selectedSeat && (
        <div className="mt-4 p-4 border rounded bg-yellow-100">
          <p>Selected Seat: {selectedSeat}</p>
          <button
            onClick={handleBook}
            className="bg-blue-600 text-white px-4 py-2 rounded mt-2"
          >
            Confirm Booking
          </button>
        </div>
      )}
    </div>
  );
}
