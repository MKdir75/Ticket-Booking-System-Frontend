"use client";
import { useEffect, useState } from "react";
import { apiRequest } from "../../lib/api";
import BookingCard from "../../components/BookingCard";

export default function BookingsPage() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token") || undefined;
    apiRequest("/bookings", "GET", undefined, token).then(setBookings);
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">My Bookings</h2>
      <div className="space-y-4">
        {bookings.map((booking: any) => (
          <BookingCard key={booking.id} booking={booking} />
        ))}
      </div>
    </div>
  );
}
