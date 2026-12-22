import { format, parseISO } from "date-fns";
import type { Post } from "../types";

interface DateFormatterProps {
  dateString: Post["date"];
}

export function DateFormatter({ dateString }: DateFormatterProps) {
  const date = parseISO(dateString);
  return <time dateTime={dateString}>{format(date, "d LLLL yyyy")}</time>;
}
