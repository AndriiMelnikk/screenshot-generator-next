import { Avatar } from '@chakra-ui/react';

interface Props {
  user: {
    id: string;
    nikname: string;
    img: string;
  };
  forwarded?: boolean;
}

const AvatarComponent: React.FC<Props> = ({ user, forwarded }) => {
  return (
    <Avatar.Root
      height={forwarded ? '20px' : '33px'}
      width={forwarded ? '20px' : '33px'}
      mt={forwarded ? '2px' : '-1px'}
      ml={forwarded ? '-7px' : '-1px'}
    >
      <Avatar.Fallback name={user.nikname} />
      <Avatar.Image src={user.img} />
    </Avatar.Root>
  );
};

export default AvatarComponent;
