export interface OpeningStatus {
  isOpen: boolean;
  label: "Open Now" | "Closed";
  detail: string;
}

const OPEN_MINUTES = 15 * 60 + 30; // 3:30 PM IST
const CLOSE_MINUTES = 23 * 60; // 11:00 PM IST

export function getOpeningStatus(now: Date = new Date()): OpeningStatus {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(now);

  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? "0");
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? "0");
  const totalMinutes = hour * 60 + minute;

  if (totalMinutes >= OPEN_MINUTES && totalMinutes < CLOSE_MINUTES) {
    return {
      isOpen: true,
      label: "Open Now",
      detail: "Open until 11:00 PM",
    };
  }

  return {
    isOpen: false,
    label: "Closed",
    detail: totalMinutes < OPEN_MINUTES ? "Opens today at 3:30 PM" : "Opens tomorrow at 3:30 PM",
  };
}
