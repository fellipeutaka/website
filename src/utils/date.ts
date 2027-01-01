import { DateFormatter } from "@internationalized/date";
import { useExtracted, useFormatter } from "next-intl";
import type { Locale } from "next-intl";

export function formatPostDate(date: string, locale: Locale) {
  // ISO calendar dates parse at midnight UTC, regardless of the reader's zone.
  return new DateFormatter(locale, {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(date));
}

export function useFormatRange() {
  const t = useExtracted();
  const format = useFormatter();
  const month = (date: Date) =>
    format.dateTime(date, { year: "numeric", month: "long", timeZone: "UTC" });
  return (start: Date, end: Date | null) =>
    `${month(start)} - ${end ? month(end) : t("Present")}`;
}
