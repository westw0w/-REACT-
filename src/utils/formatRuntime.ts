export function formatRuntime(runtime: number | null) {
  if (runtime === null) return "";

  const hours = Math.floor(runtime / 60);
  const minutes = runtime % 60;

  if (hours > 0 && minutes > 0) {
    return `${hours}ч ${minutes}м`;
  } else if (hours > 0) {
    return `${hours}ч`;
  } else {
    return `${minutes}м`;
  }
};

export default formatRuntime;