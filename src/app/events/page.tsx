"use client";
import { useEffect, useState } from "react";
import { apiRequest } from "../../lib/api";
import EventCard from "../../components/EventCard";

export default function EventsPage() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token") || undefined;
    apiRequest("/events", "GET", undefined, token).then(setEvents);
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Events</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {events.map((event: any) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
}
