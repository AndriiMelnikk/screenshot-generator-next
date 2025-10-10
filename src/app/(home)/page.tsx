'use client';

import Chat from '@/components/home/chat';
import CreateChat from '@/components/home/create-chat';
import { Button, Grid, Center } from '@chakra-ui/react';
import { toPng } from 'html-to-image';
import { useRef, useState } from 'react';

export type MessageType = {
  type: 'message';
  user: {
    id: string;
    nikname: string;
    img: string;
    view: boolean;
  };
  text?: string;
  img?: string;
  timeAgo?: string;
  reading?: string;
  time?: string;
  forwarded?: (MessageType | DateType)[];
};

export type DateType = {
  type: 'date';
  text: string;
  time?: string;
  user?:{
    id: string;
    nikname: string;
    img: string;
    view: boolean;
  };
};

export default function Home() {
  const ref = useRef<HTMLDivElement>(null);
  const [sheets, setSheet] = useState<(MessageType | DateType)[][]>([[]]);
  const [selectedSheet, setSelectedSheet] = useState(0);
  const [selectedProfile, setSelectedProfile] = useState<string | null>(null);
  const [mainProfile, setMainProfile] = useState<string | null>(null);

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
      <Center textStyle="2xl" margin="10px 0">
        <Button onClick={handleDownload} variant="subtle" colorPalette="green">
          Завантажити фото
        </Button>
      </Center>

      <Grid templateColumns="550px 1fr" gap="6">
        <Chat ref={ref} messages={message_to_screenshot} />
        <CreateChat
          sheets={sheets}
          setSelectedSheet={setSelectedSheet}
          setSelectedProfile={setSelectedProfile}
          selectedProfile={selectedProfile}
          mainProfile={mainProfile}
          setMainProfile={setMainProfile}
          setSheet={setSheet}
          selectedSheet={selectedSheet}
        />
      </Grid>
    </>
  );
}
