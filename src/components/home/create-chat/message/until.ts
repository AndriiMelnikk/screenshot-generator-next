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

export { reading_frameworks, time_frameworks, isValidTime, addMinutesToTimeJS };
