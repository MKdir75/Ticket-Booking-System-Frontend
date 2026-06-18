export default function BookingCard({ booking }: { booking: any }) {
  return (
    <div className="border rounded-lg p-4 shadow bg-white">
      <h3 className="text-lg font-bold">Booking #{booking.id}</h3>
      <p>User: {booking.user?.email}</p>
      <p>Event: {booking.event?.name}</p>
      <p>Seat: {booking.seat?.seatNumber}</p>
      <p>Status: {booking.paid ? "Paid ✅" : "Pending ❌"}</p>
    </div>
  );
}
