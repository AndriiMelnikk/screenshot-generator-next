import { Box, Flex, Text } from '@chakra-ui/react';
import { IoMdDoneAll } from 'react-icons/io';

interface Props {
  user?: {
    id: string;
    nikname: string;
    img: string;
  };
  dayAgo?: number;
  reading?: 'y' | 'n';
  time?: string;
  forwarded?: boolean;
}

const HeaderComponent: React.FC<Props> = ({ user, dayAgo, reading, time, forwarded }) => {
  return (
    <Flex justify="space-between" align="flex-start">
      {user && (
        <Text
          fontWeight="bold"
          color="blue.500"
          fontSize="14px"
          mt={forwarded ? '0px' : '-5px'}
          letterSpacing="-0.9px"
        >
          {user.nikname}
          {dayAgo && (
            <Box as="span" ml="10px" fontWeight="400" color="gray.500">
              {dayAgo}д
            </Box>
          )}
        </Text>
      )}

      <Flex gap="4px" align="flex-start" mt="-2px" mr="-3px">
        {reading && (
          <Text mt="2px" color={reading == 'y' ? 'blue.500' : 'gray.500'}>
            <IoMdDoneAll size="14px" />
          </Text>
        )}
        {time && (
          <Text fontSize="12px" color="gray.500">
            {time}
          </Text>
        )}
      </Flex>
    </Flex>
  );
};

export default HeaderComponent;
