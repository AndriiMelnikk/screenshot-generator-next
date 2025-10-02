import { Avatar } from '@chakra-ui/react';

interface Props {
  user: {
    id: string;
    nikname: string;
    img: string;
  };
}

const AvatarComponent: React.FC<Props> = ({ user }) => {
  return (
    <Avatar.Root>
      <Avatar.Fallback name={user.nikname} />
      <Avatar.Image src={user.img} />
    </Avatar.Root>
  );
};

export default AvatarComponent;
