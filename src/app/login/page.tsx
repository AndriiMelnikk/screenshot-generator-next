import Registratoin from '@/components/login/registration';
import SignIn from '@/components/login/sign-in';
import { AbsoluteCenter } from '@chakra-ui/react';

export default function Home() {
  return (
    <>
      <Registratoin />
      <AbsoluteCenter>
        <SignIn />
      </AbsoluteCenter>
    </>
  );
}
