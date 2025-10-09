'use client';
import React, { useState } from 'react';

import { Box, Button, createListCollection, Grid, GridItem } from '@chakra-ui/react';
import TextareaComponent from './textarea';
import TimeComponent from './time';
import ImgComponent from './ImgUpload';
import { DateType, MessageType } from '@/app/(home)/page';
import { Profile } from '@/types/profile';
import { toaster } from '@/components/ui-settings/toaster';
import { uploadImg } from '@/services/uploadImg';
import SelectProfile from '@/components/ui/selectProfile';
import SelectedComponent from './select';
import dayjs from 'dayjs';
import TimeAgoComponent from './timeAgo';
import { addMinutesToTimeJS, isValidTime, reading_frameworks, time_frameworks } from '../until';

type Props = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  sheet: (any | MessageType)[];
  addMessage: (message: MessageType | DateType, forwarded?: boolean) => void;
  profile: Profile;
  selection: Profile[];
  timeLastSheet?: string;
};

const CompnentMessages: React.FC<Props> = ({
  addMessage,
  profile,
  sheet,
  selection,
  timeLastSheet,
}) => {
  const [text, setText] = useState('');
  const [reading, setReading] = useState<string>('undefined');
  const [valueTime, setValueTime] = useState<string>('absolute');
  const [time, setTime] = useState('');
  const [timeAgo, setTimeAgo] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [selectedProfile, setSelectedProfile] = useState<string | null>(null);

  const profileForwarded: Profile = JSON.parse(selectedProfile || '{}');

  const errM = (text: string) =>
    toaster.create({
      description: text,
      type: 'error',
      closable: true,
    });

  const add = async () => {
    let serTime = time;

    if (!sheet) {
      toaster.create({
        description: 'Оберіть лист',
        type: 'error',
        closable: true,
      });
      return;
    }

    if (!profile.id) {
      errM('Оберіть профіль');
      return;
    }

    if (!timeAgo) {
      errM('Оберіть день повідомлення назад');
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
    }

    if (valueTime === 'relative') {
      if (time && time !== '0' && (isNaN(Number(time)) || Number(time) < 0)) {
        errM('Вкажіть коректне число (хвилини ≥ 0)');
        return;
      }

      const minutesToAdd = Number(time) || 0;

      if (timeLastSheet) {
        serTime = addMinutesToTimeJS(timeLastSheet, minutesToAdd);
      } else {
        serTime = addMinutesToTimeJS(dayjs().format('HH:mm'), minutesToAdd);
      }
    }

    if (!text && !file) {
      errM('Повідомлення має містити текст або фото');
      return;
    }
    if (!text && !file) {
      errM('Повідомлення має містити текст або фото');
      return;
    }

    const isSameUser = sheet.length > 0 && sheet[sheet.length - 1]?.user?.id === profile.id;
    let _url = '';

    if (file) {
      await uploadImg(file).then((res) => {
        _url = res;
      });
    }

    const baseMessage: MessageType = {
      type: 'message',
      ...(reading && { reading }),
      ...(serTime && { time: serTime }),
      user: {
        id: profile.id,
        nikname: `${profile.name} ${profile.lastname}`,
        img: profile.img,
        view: !isSameUser,
      },
      forwarded: [
        {
          type: 'message',
          user: {
            id: profileForwarded.id,
            nikname: `${profileForwarded.name} ${profileForwarded.lastname}`,
            img: profileForwarded.img,
            view: !isSameUser,
          },
          ...(text && { text }),
          ...(_url && { img: _url }),
          ...(timeAgo && { timeAgo }),
          reading: 'undefined',
        },
      ],
    };

    addMessage(baseMessage, true);
  };

  const members = createListCollection({
    items: selection,
    itemToString: (item) => item.name,
    itemToValue: (item) => JSON.stringify(item),
  });

  return (
    <Box>
      <Grid templateRows="50px 50px 50px" templateColumns="repeat(4, 1fr)" gap="6" mb="20px">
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

        <GridItem>
          <TimeAgoComponent value={timeAgo} setTime={setTimeAgo} />
        </GridItem>

        <GridItem colSpan={2} rowSpan={2}>
          <TextareaComponent setText={setText} value={text} />
        </GridItem>
        <GridItem>
          <ImgComponent setFile={setFile} />
        </GridItem>

        <GridItem>
          <SelectProfile
            members={members}
            title="Оберіть профіль"
            setSelectedProfile={setSelectedProfile}
          />
        </GridItem>
      </Grid>
      <Button onClick={add}>Додати повідомлення</Button>
    </Box>
  );
};

export default CompnentMessages;
