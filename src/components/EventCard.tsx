import Link from "next/link";

export default function EventCard({ event }: { event: any }) {
  return (
    <div className="border rounded-lg p-4 shadow bg-white">
      <h3 className="text-xl font-bold">{event.name}</h3>
      <p className="text-gray-600">{event.date}</p>
      <p className="text-gray-700">{event.location}</p>
      <Link href={`/seats/${event.id}`}>
        <button className="mt-2 bg-blue-500 text-white px-3 py-1 rounded">
          Book Now
        </button>
      </Link>
    </div>
  );
}
