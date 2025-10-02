import { Box, Flex, Image, Text } from '@chakra-ui/react';

interface Props {
  text?: string;
  img?: string;
}

const ContentComponent: React.FC<Props> = ({ text, img }) => {
  return (
    <Flex justify="space-between" align="flex-start" direction="column">
      {img && (
        <Box
          borderRadius="20px"
          border="1px solid translate"
          borderColor="red.800"
          overflow="hidden"
          width="80%"
          minH="150px"
          maxH="300px"
          mb="15px"
          mt="5px"
        >
          <Image height="100%" width="100%" src={img} />
        </Box>
      )}

      {text && (
        <Text
          lineHeight="20px"
          letterSpacing="-1px"
          maxW="87%"
          marginTop="-8px"
          whiteSpace="pre-line"
        >
          {text}
        </Text>
      )}
    </Flex>
  );
};

export default ContentComponent;
