/**
 * ONE switch for every winter item on the website.
 *
 * Winter shows when WINTER_ON is true AND the date is 15 Nov – 15 Feb (same window as the app's winter theme).
 * When the app goes back to the normal look, set WINTER_ON = false and ALL winter items
 * disappear at once: the winter section on the homepage, on /games and the winter Spark card on /spark.
 */
export const WINTER_ON = true;

export const isWinterSeason = (d = new Date()) => {
  const m = d.getMonth(); // 0 = Jan
  const day = d.getDate();
  return m === 10 ? day >= 15 : m === 11 || m === 0 || (m === 1 && day <= 15);
};

export const showWinter = () => WINTER_ON && isWinterSeason();
