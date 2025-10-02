import Chat from '@/components/home/chat';
import MessageComponent from '@/components/home/mesaage';
import { Box, Text } from '@chakra-ui/react';

export default function Home() {
  return (
    <>
      <Text textStyle="2xl" textAlign="center" margin="10px 0">
        Створити скріншот
      </Text>

      <Chat />
    </>
  );
}
