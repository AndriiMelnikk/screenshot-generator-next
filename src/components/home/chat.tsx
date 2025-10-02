import MessageComponent from '@/components/home/mesaage';
import { Flex, For } from '@chakra-ui/react';

const mesaage = [
  {
    user: {
      id: '1',
      nikname: 'Андрій Мельник',
      img: 'https://images.unsplash.com/flagged/photo-1572491259205-506c425b45c3',
    },
    img: 'https://images.unsplash.com/flagged/photo-1572491259205-506c425b45c3',
    dayAgo: 2,
    reading: 'n' as 'y' | 'n',
    time: '13:50',
    text: `Да, читал эти творения, но там скорее какие-то примитивные знания, нужно в студенческие годы изучать такое, чтобы понимание было как копить свой капитал.
      Да и было бы что вкладывать)Тут хоть бы долги отдать там и дышать легче станет, тогда и можно думать о диверсификации!`,
  },
  {
    user: {
      id: '1',
      nikname: 'Андрій Мельник',
      img: 'https://images.unsplash.com/flagged/photo-1572491259205-506c425b45c3',
    },
    // dayAgo: 2,
    reading: 'y' as 'y' | 'n',
    time: '13:50',
    text: `Да, читал эти творения, но там скорее какие-то примитивные знания, нужно в студенческие годы изучать такое, чтобы понимание было как копить свой капитал.
      
    Да и было бы что вкладывать)Тут хоть бы долги отдать там и дышать легче станет, тогда и можно думать о диверсификации!`,
  },
];

const Chat = () => {
  return (
    <>
      <Flex gap="20px" flexDirection="column">
        <MessageComponent />
        <For each={mesaage}>
          {(item, index) => (
            <div key={index}>
              <MessageComponent {...item} reading={item.reading} />
            </div>
          )}
        </For>
      </Flex>
    </>
  );
};

export default Chat;
