export function fromStartOfThisMonthToToday(): [Date, Date] {
  const startOfMonth = new Date();
  startOfMonth.setDate(1);
  const today = new Date();
  today.setDate(new Date().getDate() + 1);
  return [startOfMonth, today];
}

export function convertMonthNumberToMonthName(month_number: number) {
  const months: string[] = [
    'Januari',
    'Februari',
    'Maret',
    'April',
    'Mei',
    'Juni',
    'Juli',
    'Agustus',
    'September',
    'Oktober',
    'November',
    'Desember',
  ];
  return months[month_number];
}

export function convertMonthNumberToShortMonthName(month_number: number) {
  const months: string[] = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'Mei',
    'Jun',
    'Jul',
    'Agu',
    'Sep',
    'Okt',
    'Nov',
    'Des',
  ];
  return months[month_number];
}

export function fromStartOfLastMonthToTodayOnLastMonth(): [Date, Date] {
  const startOfMonth = new Date();
  const today = new Date();
  startOfMonth.setDate(1);
  startOfMonth.setMonth(today.getMonth() - 1);
  today.setDate(1);
  today.setDate(0);
  return [startOfMonth, today];
}

export function formatDateToDateMonthString(date: Date) {
  return `${date.getDate()}/${date.getMonth() + 1}`;
}

export function weeksQuery() {
  const startOfThisWeek = new Date();
  const endOfThisWeek = new Date();
  const startOfLastWeek = new Date();
  startOfThisWeek.setDate(startOfThisWeek.getDate() - startOfThisWeek.getDay());
  startOfLastWeek.setDate(
    startOfLastWeek.getDate() - startOfLastWeek.getDay() - 7,
  );
  endOfThisWeek.setDate(endOfThisWeek.getDate() - endOfThisWeek.getDay() + 7);
  return {
    startOfThisWeek,
    endOfThisWeek,
    startOfLastWeek,
    endOfLastWeek: startOfThisWeek,
  };
}

export function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function timeAgo(date: Date): string {
  const now = new Date();
  let diff = Math.floor((now.getTime() - date.getTime()) / 1000);
  if (diff < 0) return 'in the future';

  const units = [
    { name: 'decade', secs: 60 * 60 * 24 * 365.25 * 10 },
    { name: 'year', secs: 60 * 60 * 24 * 365.25 },
    { name: 'month', secs: 60 * 60 * 24 * 30.44 },
    { name: 'day', secs: 60 * 60 * 24 },
    { name: 'hour', secs: 60 * 60 },
    { name: 'minute', secs: 60 },
    { name: 'second', secs: 1 },
  ];

  const parts: string[] = [];
  for (const unit of units) {
    if (diff >= unit.secs || (unit.name === 'second' && parts.length === 0)) {
      const amount = Math.floor(diff / unit.secs);
      if (amount > 0 || unit.name === 'second') {
        parts.push(`${amount} ${unit.name}${amount !== 1 ? 's' : ''}`);
        diff = diff - amount * unit.secs;
      }
    }
  }

  return `${parts.join(' ')} ago`;
}
