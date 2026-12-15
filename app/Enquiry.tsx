"use client";
import { useState } from "react";
import { whatsapp } from "./shop";

const fields: Record<string, string[]> = {
  "a custom bouquet": ["Favourite flowers", "Colours", "Budget (₹)"],
  "International wholesale": [
    "Destination country",
    "Products",
    "Estimated quantities",
  ],
  "Weddings & events": [
    "Event date",
    "Venue or city",
    "Flowers and quantities",
  ],
};
export default function Enquiry({ topic }: { topic: string }) {
  const [values, setValues] = useState<Record<string, string>>({});
  const labels = fields[topic] ?? [];
  const message = [
    "Hi Twistyy.craft! I’m interested in " + topic + ".",
    ...[...labels, "Details"]
      .filter((label) => values[label]?.trim())
      .map((label) => label + ": " + values[label].trim()),
  ].join("\n");
  return (
    <form
      className="order"
      onSubmit={(e) => {
        e.preventDefault();
        window.open(whatsapp(message), "_blank", "noopener,noreferrer");
      }}
    >
      {labels.map((label) => (
        <label key={label}>
          {label}
          <input
            required
            pattern={label === "Event date" ? undefined : ".*\\S.*"}
            maxLength={90}
            type={label === "Event date" ? "date" : "text"}
            onChange={(e) => setValues({ ...values, [label]: e.target.value })}
          />
        </label>
      ))}
      <label>
        Details (optional)
        <textarea
          maxLength={350}
          onChange={(e) => setValues({ ...values, Details: e.target.value })}
        />
      </label>
      <button type="submit" className="pill">Send via WhatsApp</button>
    </form>
  );
}
