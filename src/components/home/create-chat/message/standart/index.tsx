'use client';
import React, { useState } from 'react';

import { Box, Button, createListCollection, Grid, GridItem } from '@chakra-ui/react';
import SelectedComponent from './select';
import TextareaComponent from './textarea';
import TimeComponent from './time';
import ImgComponent from './ImgUpload';
import { DateType, MessageType } from '@/app/(home)/page';
import { Profile } from '@/types/profile';
import { toaster } from '@/components/ui-settings/toaster';
import dayjs from 'dayjs';
import fileToBase64 from '@/lib/fileToBase64';
import { uploadImg } from '@/services/upload';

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

type Props = {
  sheet: (any | MessageType)[];
  addMessage: (message: MessageType | DateType) => void;
  profile: Profile;
  timeLastSheet?: string;
};

const CompnentMessages: React.FC<Props> = ({ addMessage, profile, sheet, timeLastSheet }) => {
  const [text, setText] = useState('');
  const [reading, setReading] = useState<string>('undefined');
  const [valueTime, setValueTime] = useState<string>('absolute');
  const [time, setTime] = useState('');
  const [file, setFile] = useState<File | null>(null);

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

  const errM = (text: string) =>
    toaster.create({
      description: text,
      type: 'error',
      closable: true,
    });

  const add = async () => {
    let serTime = time;

    if (!profile.id) {
      errM('Оберіть профіль');
      return;
    }
    if (valueTime === 'absolute') {
      if (!time) {
        errM('Встановіть час');
        return;
      }
      if (!isValidTime(time)) {
        errM('Встановіть правильний час');
        return;
      }
      serTime = time;
    }

    if (valueTime === 'relative') {
      if (time && time !== '0' && (isNaN(Number(time)) || Number(time) < 0)) {
        errM('Вкажіть коректне число (хвилини ≥ 0)');
        return;
      }

      const minutesToAdd = Number(time) || 0;

      if (
        sheet.length &&
        sheet[sheet.length - 1].time &&
        isValidTime(sheet[sheet.length - 1].time)
      ) {
        console.log('уже є повідомлення');
        serTime = addMinutesToTimeJS(sheet[sheet.length - 1].time, minutesToAdd);
      } else {
        console.log('немає повідомлень', timeLastSheet);
        serTime = addMinutesToTimeJS(dayjs().format('HH:mm'), minutesToAdd);
      }
    }

    if (!text && !file) {
      errM('Повідомлення має містити текст або фото');
      return;
    }

    const isSameUser = sheet.length > 0 && sheet[sheet.length - 1].user.id === profile.id;
    let _url = '';

    if (file) {
      await uploadImg(file).then((res) => {
        _url = res;
      });
    }

    const baseMessage: MessageType = {
      type: 'message',
      ...(text && { text }),
      ...(reading && { reading }),
      ...(serTime && { time: serTime }),
      ...(_url && { img: _url }),
      user: {
        id: profile.id,
        nikname: `${profile.name} ${profile.lastname}`,
        img: profile.img,
        view: !isSameUser,
      },
    };

    addMessage(baseMessage);
  };

  return (
    <Box>
      <Grid templateRows="50px 220px" templateColumns="repeat(3, 1fr)" gap="6" mb="20px">
        <GridItem>
          <SelectedComponent
            set={setValueTime}
            frameworks={time_frameworks}
            title="Тип часу"
            placeholder="12:40"
          />
        </GridItem>
        <GridItem>
          <TimeComponent value={time} setTime={setTime} valueTime={valueTime} />
        </GridItem>
        <GridItem>
          <SelectedComponent
            set={setReading}
            frameworks={reading_frameworks}
            title="Статус повідомлення"
            placeholder="Обрати статус"
          />
        </GridItem>
        <GridItem colSpan={2}>
          <TextareaComponent setText={setText} value={text} />
        </GridItem>
        <GridItem>
          <ImgComponent setFile={setFile} />
        </GridItem>
      </Grid>
      <Button onClick={add}>Додати повідомлення</Button>
    </Box>
  );
};

export default CompnentMessages;
