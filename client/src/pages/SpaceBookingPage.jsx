import { useState } from "react";

const SPACES = [
  { id: "1", name: "Room A (4 seats)" },
  { id: "2", name: "Room B (8 seats)" },
  { id: "3", name: "Quiet Study Pod (1 seat)" },
];

export default function SpaceBookingPage() {
  const [form, setForm] = useState({
    spaceId: "",
    date: "",
    startTime: "",
    endTime: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Booking request:", form);
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 flex flex-col gap-2 max-w-sm">
      <h1 className="text-xl font-bold">Book a Study Space</h1>
      <select
        name="spaceId"
        value={form.spaceId}
        onChange={handleChange}
        required
      >
        <option value="">Select a study space</option>
        {SPACES.map((s) => (
          <option key={s.id} value={s.id}>
            {s.name}
          </option>
        ))}
      </select>
      <input
        type="date"
        name="date"
        value={form.date}
        onChange={handleChange}
        required
      />
      <input
        type="time"
        name="startTime"
        value={form.startTime}
        onChange={handleChange}
        required
      />
      <input
        type="time"
        name="endTime"
        value={form.endTime}
        onChange={handleChange}
        required
      />
      <button type="submit">Request Booking</button>
    </form>
  );
}