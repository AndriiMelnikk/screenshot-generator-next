'use client';

import Chat from '@/components/home/chat';
import CreateChat from '@/components/home/create-chat';
import { Profile } from '@/types/profile';
import { Button, Grid, Text } from '@chakra-ui/react';
import { toPng } from 'html-to-image';
import { useRef, useState } from 'react';

export type MessageType = {
  type: 'message';
  user?: {
    id: string;
    nikname: string;
    img: string;
  };
  text?: string;
  img?: string;
  dayAgo?: number;
  reading?: 'y' | 'n';
  time?: string;
  forwarded?: (MessageType | DateType)[];
};

export type DateType = {
  type: 'date';
  text: string;
};

const mesaage: (MessageType | DateType)[] = [
  {
    type: 'message',
    user: {
      id: '1',
      nikname: 'Андрій Мельник',
      img: '/profiles/ava-1759353772277.png',
    },
    // dayAgo: 2,
    reading: 'y',
    time: '13:50',
    text: `Держи, можешь отписать)`,
    forwarded: [
      {
        type: 'message',
        user: {
          id: '1',
          nikname: 'Андрій Мельник',
          img: '/profiles/ava-1759353772277.png',
        },
        dayAgo: 1,
        reading: 'n',
        time: '13:50',
        text: `Здравствуйте, Валерий. Хотел бы уточнить по следующему событию, чтобы понимать когда нужно освободить время. И если возможно, мой товарищ хочет с вами сотрудничать, это можно устроить, набираете ли еще клиентов?`,
      },
      {
        type: 'message',
        user: {
          id: '1',
          nikname: 'Андрій Мельник',
          img: '/profiles/ava-1759353772277.png',
        },
        dayAgo: 2,
        reading: 'y',
        time: '13:50',
        text: `конидат должен быть совершеннотим,
алеко ном и осознаьать огьетстьенность за coow
действия. Если у Вас есть сомнения в наличии этих качеств, прошу воздержаться и сохранить место для другого кандидата.
Если же Вы полностью уверены в своём товарище, передайте ему мой`,
      },
      {
        type: 'date',
        text: `
Если же Вы полностью уверены в своём товарище, передайте ему мой`,
      },
    ],
  },

  {
    type: 'message',
    user: {
      id: '1',
      nikname: 'Андрій Мельник',
      img: '/profiles/ava-1759353772277.png',
    },
    img: '/profiles/ava-1759353772277.png',
    dayAgo: 2,
    reading: 'n',
    time: '13:50',
    text: `Да, читал эти творения, но там скорее какие-то примитивные знания, нужно в студенческие годы изучать такое, чтобы понимание было как копить свой капитал.
      Да и было бы что вкладывать)Тут хоть бы долги отдать там и дышать легче станет, тогда и можно думать о диверсификации!`,
  },
  {
    type: 'date',
    text: '24 червня',
  },
  {
    type: 'message',
    user: {
      id: '1',
      nikname: 'Андрій Мельник',
      img: '/profiles/ava-1759353772277.png',
    },
    dayAgo: 2,
    reading: 'y',
    time: '13:50',
    text: `Ничего себе, спасибо тебе огромное! Слушай, я почитал об этих маркетмейкарх поподробнее и реально таким промышляют, но для меня тема совсем новая.. Можешь пару прошлых наводок переслать мне? Хочу убедится в реальности всего этого, сам понимаешь`,
  },
];

export default function Home() {
  const ref = useRef<HTMLDivElement>(null);
  const [sheets, setSheet] = useState<(MessageType | DateType)[][]>([[]]);
  const [selectedSheet, setSelectedSheet] = useState(0);
  const [selectedProfile, setSelectedProfile] = useState<string | null>(null);

  const handleDownload = async () => {
    if (!ref.current) return;

    try {
      const dataUrl = await toPng(ref.current, { quality: 1 });
      const link = document.createElement('a');
      link.download = 'screenshot.png';
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error('Помилка створення картинки:', error);
    }
  };

  const message_to_screenshot =
    selectedSheet >= 0 ? sheets[selectedSheet] : sheets.flat().map((el) => ({ ...el }));

  return (
    <>
      <Text textStyle="2xl" textAlign="center" margin="10px 0">
        Створити скріншот
      </Text>

      <Grid templateColumns="472px 1fr" gap="6">
        <Chat ref={ref} messages={message_to_screenshot} />
        <CreateChat
          sheets={sheets}
          setSelectedSheet={setSelectedSheet}
          setSelectedProfile={setSelectedProfile}
          selectedProfile={selectedProfile}
          setSheet={setSheet}
          selectedSheet={selectedSheet}
        />
      </Grid>
    </>
  );
}
