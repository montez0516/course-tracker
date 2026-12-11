export function formatLocalDateTime(date = new Date()) {
  const localDate = new Date(date);

  localDate.setMinutes(localDate.getMinutes() - localDate.getTimezoneOffset());

  return localDate.toISOString().slice(0, 16);
}

export function isPastDate(date) {
  if (!date) return true;

  const localDate = new Date(date);

  return localDate.getTime() < Date.now();
}
