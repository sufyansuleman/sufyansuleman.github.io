const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// "2024-09" becomes "Sep 2024". A plain year stays as it is, as in the PDF CV.
function formatMonth(date: string): string {
  const [year, month] = date.split('-');
  return month ? `${MONTHS[Number(month) - 1]} ${year}` : year;
}

export function formatPeriod(start: string, end?: string): string {
  return `${formatMonth(start)} to ${!end || end === 'present' ? 'present' : formatMonth(end)}`;
}
