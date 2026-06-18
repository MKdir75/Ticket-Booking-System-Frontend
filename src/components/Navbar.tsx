import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 text-white px-6 py-4 flex justify-between items-center shadow-lg">
      <h1 className="font-extrabold text-2xl tracking-wide">🎟️ TicketBooking</h1>
      <div className="space-x-6 flex">
        <Link
          href="/"
          className="hover:text-yellow-300 transition-colors duration-300 font-medium"
        >
          Home
        </Link>
        <Link
          href="/events"
          className="hover:text-yellow-300 transition-colors duration-300 font-medium"
        >
          Events
        </Link>
        <Link
          href="/bookings"
          className="hover:text-yellow-300 transition-colors duration-300 font-medium"
        >
          Bookings
        </Link>
        <Link
          href="/login"
          className="hover:text-yellow-300 transition-colors duration-300 font-medium"
        >
          Login
        </Link>
        <Link
          href="/register"
          className="hover:text-yellow-300 transition-colors duration-300 font-medium"
        >
          Register
        </Link>
      </div>
    </nav>
  );
}
