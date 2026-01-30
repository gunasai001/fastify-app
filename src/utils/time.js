import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc.js';
import timezone from 'dayjs/plugin/timezone.js';

dayjs.extend(utc);
dayjs.extend(timezone);

const IST_TZ = 'Asia/Kolkata';

export function toIST(date) {
  return dayjs(date).tz(IST_TZ).format('YYYY-MM-DD HH:mm:ss');
}
