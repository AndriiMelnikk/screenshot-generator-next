import { Center, Text } from '@chakra-ui/react';

type Props = {
  text: string;
};

const DateComponent: React.FC<Props> = ({ text }) => {
  return (
    <>
      <Center>
        <Text lineHeight="20px" letterSpacing="-1px" color="gray.500">
          {text}
        </Text>
      </Center>
    </>
  );
};

export default DateComponent;
