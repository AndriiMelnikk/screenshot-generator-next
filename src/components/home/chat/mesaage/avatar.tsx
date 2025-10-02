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
      height={forwarded ? '30px' : '40px'}
      width={forwarded ? '30px' : '40px'}
      mt={forwarded ? '2px' : '-2px'}
      ml={forwarded ? '-7px' : '-2px'}
    >
      <Avatar.Fallback name={user.nikname} />
      <Avatar.Image src={user.img} />
    </Avatar.Root>
  );
};

export default AvatarComponent;
