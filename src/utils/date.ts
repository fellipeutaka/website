import { DateFormatter } from "@internationalized/date";

export function formatDate(
  date: string | Date,
  options?: Intl.DateTimeFormatOptions
) {
  return new DateFormatter("en-US", options).format(new Date(date));
}

export function formatPostDate(date: string) {
  // ISO calendar dates parse at midnight UTC, regardless of the reader's zone.
  return formatDate(date, { dateStyle: "long", timeZone: "UTC" });
}

export function formatRange(start: Date, end: Date | null) {
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
  };

  return `${formatDate(start, options)} - ${end ? formatDate(end, options) : "Present"}`;
}
