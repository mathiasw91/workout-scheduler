import dayjs from "dayjs";
import minMax from 'dayjs/plugin/minMax';
import de from 'dayjs/locale/de';

dayjs.locale(de);
dayjs.extend(minMax);

const DATE_FORMAT = 'YYYY-MM-DD';
const DATE_FORMAT_PRINT = 'DD.MM.YYYY';

export function formatDateForPrint(date: string) {
  return dayjs(date).format(DATE_FORMAT_PRINT);
}

export function getEarliestDate(dateStrings: string[]) {
  if (!dateStrings?.length) return null;
  const dates = dateStrings.map(dateStr => dayjs(dateStr));
  const earliestDate = dayjs.min(dates);
  return earliestDate?.isValid() ? earliestDate.format(DATE_FORMAT) : null;
}

export function getToday() {
  return dayjs().format(DATE_FORMAT);
}

export function isToday(date: string) {
  return dayjs(date).isSame(dayjs(), 'day');
}