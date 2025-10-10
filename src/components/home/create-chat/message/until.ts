import { createListCollection } from '@chakra-ui/react';

const reading_frameworks = createListCollection({
  items: [
    { value: 'undefined', label: 'Не показувати' },
    { value: 'y', label: 'Прочитано' },
    { value: 'n', label: 'Не прочитано' },
  ],
});

const time_frameworks = createListCollection({
  items: [
    { value: 'absolute', label: 'Власний' },
    { value: 'relative', label: 'Відносиний' },
  ],
});

const isValidTime = (time?: string): boolean => {
  if (typeof time !== 'string') return false;
  time = time.trim();
  if (time.length !== 5) return false;
  const timeRegex = /^([01]\d|2[0-3]):[0-5]\d$/;
  return timeRegex.test(time);
};

const addMinutesToTimeJS = (time: string, minutes: number): string => {
  const [hoursStr, minutesStr] = time.split(':');

  const hours = parseInt(hoursStr, 10);
  const mins = parseInt(minutesStr, 10);
  if (isNaN(hours) || isNaN(mins)) {
    const now = new Date();
    return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(
      2,
      '0'
    )}`;
  }

  let totalMinutes = hours * 60 + mins + minutes;

  totalMinutes = ((totalMinutes % 1440) + 1440) % 1440;

  const newHours = Math.floor(totalMinutes / 60);
  const newMinutes = totalMinutes % 60;

  return `${String(newHours).padStart(2, '0')}:${String(newMinutes).padStart(2, '0')}`;
};

function checkTimeDifference(time1: string, time2: string, minutes: number): boolean {
  // Парсимо час у години і хвилини
  const [h1, m1] = time1.split(':').map(Number);
  const [h2, m2] = time2.split(':').map(Number);

  // Переводимо у хвилини
  const total1 = h1 * 60 + m1;
  const total2 = h2 * 60 + m2;

  // Різниця у хвилинах
  const diff = total2 - total1;

  // Якщо час2 більший на minutes або більше → false, інакше → true
  return diff < minutes;
}

export { reading_frameworks, time_frameworks, isValidTime, addMinutesToTimeJS ,checkTimeDifference};
