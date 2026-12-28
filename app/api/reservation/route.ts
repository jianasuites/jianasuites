import { NextResponse } from "next/server";
import { formatToDisplay, parseDateStrict } from "@/lib/dates";

const maxBodyLength = 2000;
const maxNameLength = 80;
const day = 24 * 60 * 60 * 1000;

// Basic rate limit. The counts live in the memory of one server instance, so this slows a script down
// but is not a hard limit. It is generous because many phones can share one mobile network address.
const windowMs = 10 * 60 * 1000;
const maxPerWindow = 10;
const recent = new Map<string, number[]>();

function isRateLimited(address: string) {
  const now = Date.now();
  for (const [key, times] of recent) {
    if (now - times[times.length - 1] > windowMs) recent.delete(key);
  }
  const times = (recent.get(address) ?? []).filter((time) => now - time < windowMs);
  if (times.length >= maxPerWindow) return true;
  recent.set(address, [...times, now]);
  return false;
}

/** The message is shown to the guest, so it must never hold internal details. */
const fail = (status: number, error: string) => NextResponse.json({ success: false, error }, { status });
const unavailable = () => fail(503, "We could not send your request just now.");

const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");

/** Text such as "2", "" when nothing was sent, or null when it is not a whole number in range. */
function guestCount(value: unknown, min: number, max: number): string | null {
  const count = text(value);
  if (!count) return "";
  return /^\d{1,2}$/.test(count) && Number(count) >= min && Number(count) <= max ? count : null;
}

/** Both dates or neither, in order, and within the next year. One spare day covers other time zones. */
function datesAreValid(checkIn: string, checkOut: string) {
  if (!checkIn && !checkOut) return true;
  const arrival = parseDateStrict(checkIn)?.getTime();
  const departure = parseDateStrict(checkOut)?.getTime();
  if (!arrival || !departure) return false;
  const now = Date.now();
  return arrival > now - 2 * day && departure > arrival && departure < now + 367 * day;
}

export async function POST(request: Request) {
  const address = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (isRateLimited(address)) return fail(429, "You have sent several requests already. Please wait ten minutes.");

  const raw = await request.text();
  if (raw.length > maxBodyLength) return fail(413, "That request is too long.");

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
    if (!body || typeof body !== "object") throw new Error();
  } catch {
    return fail(400, "We could not read that request.");
  }

  // Hidden field that only bots fill in. They get the normal answer, and nothing is saved.
  if (text(body.website)) return NextResponse.json({ success: true });

  const guestName = text(body.guestName);
  const mobileNumber = text(body.mobileNumber);
  const checkIn = text(body.checkIn);
  const checkOut = text(body.checkOut);
  const adults = guestCount(body.adults, 1, 40);
  const children = guestCount(body.children, 0, 40);

  if (!guestName || guestName.length > maxNameLength) return fail(400, `Please enter your name, up to ${maxNameLength} letters.`);
  if (!/^\d{10}$/.test(mobileNumber)) return fail(400, "Please enter a valid 10-digit mobile number.");
  if (!datesAreValid(checkIn, checkOut)) return fail(400, "Please check your dates. Check-out must be after check-in, within the next year.");
  if (adults === null || children === null) return fail(400, "Please check the number of guests.");

  const webhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  if (!webhookUrl) {
    console.error("[api/reservation] GOOGLE_SHEET_WEBHOOK_URL is not set, so this enquiry was not saved.");
    return unavailable();
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      // The hotel's Google Sheet reads exactly these seven fields, all as text. Do not add, rename or reorder them.
      body: JSON.stringify({
        // A leading = + - or @ would run as a formula in Google Sheets.
        guestName: guestName.replace(/^[=+\-@]+/, ""),
        mobileNumber,
        checkIn: formatToDisplay(checkIn),
        checkOut: formatToDisplay(checkOut),
        adults,
        children,
        timestamp: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
      }),
      redirect: "follow",
      signal: AbortSignal.timeout(15000),
    });
    const reply = await response.text();
    if (!response.ok || reply.includes("Illegal spreadsheet id") || reply.includes("Error:")) {
      console.error(`[api/reservation] Google Apps Script failed with status ${response.status}:`, reply.slice(0, 500));
      return unavailable();
    }
  } catch (error) {
    console.error("[api/reservation] Could not reach Google Apps Script:", error instanceof Error ? error.name : "unknown error");
    return unavailable();
  }

  return NextResponse.json({ success: true });
}
