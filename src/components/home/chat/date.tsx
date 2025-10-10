import { Center, Text } from '@chakra-ui/react';

type Props = {
  text: string;
};

const DateComponent: React.FC<Props> = ({ text }) => {
  return (
    <Center my="14px">
      <Text
        fontSize="12px"
        lineHeight="1"
        color="#6D7885"
        bg="#EDEEF0"
        px="10px"
        py="6px"
        borderRadius="16px"
      >
        {text}
      </Text>
    </Center>
  );
};

export default DateComponent;
