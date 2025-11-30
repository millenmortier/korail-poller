/**
 * Returns the time string with one minute added.
 *
 * For example: "125100" becomes "125200", and "125959" becomes "130059".
 *
 * @param time in "HHMMSS" format, like "125100"
 */
export function addMinuteToTimeString(time: string): string {
  const hours = parseInt(time.substring(0, 2), 10);
  const minutes = parseInt(time.substring(2, 4), 10);
  const seconds = parseInt(time.substring(4, 6), 10);

  const date = new Date();
  date.setHours(hours);
  date.setMinutes(minutes + 1);
  date.setSeconds(seconds);

  return date.toTimeString().substring(0, 8).replace(/:/g, "");
}
