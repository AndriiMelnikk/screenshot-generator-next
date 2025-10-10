'use client';
import React, { useState } from 'react';

import { Box, Button, ButtonGroup, Grid, GridItem } from '@chakra-ui/react';
import SelectedComponent from './select';
import TextareaComponent from './textarea';
import TimeComponent from './time';
import ImgComponent from './ImgUpload';
import { DateType, MessageType } from '@/app/(home)/page';
import { Profile } from '@/types/profile';
import { toaster } from '@/components/ui-settings/toaster';
import dayjs from 'dayjs';
import { uploadImg } from '@/services/uploadImg';
import { addMinutesToTimeJS, checkTimeDifference, isValidTime, time_frameworks } from '../until';

type Props = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  sheet: (any | MessageType)[];
  addMessage: (message: MessageType | DateType) => void;
  removeMessage: () => void;
  profile: Profile;
  timeLastSheet?: string;
  mainProfile?: string | null;
};

const errM = (text: string) =>
  toaster.create({
    description: text,
    type: 'error',
    closable: true,
  });

const CompnentMessages: React.FC<Props> = ({
  addMessage,
  profile,
  sheet,
  timeLastSheet,
  removeMessage,
  mainProfile = null,
}) => {
  const [text, setText] = useState('');
  // reading is automatic now
  const [valueTime, setValueTime] = useState<string>('absolute');
  const [time, setTime] = useState('');
  const [file, setFile] = useState<File | null>(null);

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

    const isSameUser = sheet.length > 0 && sheet[sheet.length - 1]?.user?.id === profile.id;

    const timeAva = checkTimeDifference(timeLastSheet || dayjs().format('HH:mm'), serTime, 10);

    let viewAva = false;

    if (!isSameUser) {
      viewAva = true;
    } else if (!timeAva) {
      viewAva = true;
    } else {
      viewAva = false;
    }

    let _url = '';

    if (file) {
      await uploadImg(file).then((res) => {
        _url = res;
      });
    }

    const isMain = !!mainProfile && (JSON.parse(mainProfile || '{}') as Profile).id === profile.id;
    const baseMessage: MessageType = {
      type: 'message',
      ...(text && { text }),
      ...(isMain ? {} : { reading: 'y' }),
      ...(time && { time: serTime }),
      ...(_url && { img: _url }),
      user: {
        id: profile.id,
        nikname: `${profile.name} ${profile.lastname}`,
        img: profile.img,
        view: viewAva,
      },
    };

    addMessage(baseMessage);
  };


  return (
    <Box>
      <Grid templateColumns="repeat(3, 1fr)" gap="6" mb="20px">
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
          <ImgComponent setFile={setFile} />
        </GridItem>

        <GridItem colSpan={2}>
          <TextareaComponent setText={setText} value={text} />
        </GridItem>
      </Grid>
      <ButtonGroup size="sm">
        <Button onClick={add}>Додати повідомлення</Button>
        <Button colorPalette="red" variant="outline" onClick={removeMessage}>
          Видалити останнє повідомлення
        </Button>
      </ButtonGroup>
    </Box>
  );
};

export default CompnentMessages;
