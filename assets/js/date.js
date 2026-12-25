function formatDate(dateStr) {
  const [year, day, month] = dateStr.split("-");
  return `${day}.${month}.${year}`;
}

console.log(formatDate("2026-25-12"));