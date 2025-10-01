'use client';

import { Dispatch, SetStateAction, useState } from 'react';
import { Button } from '@chakra-ui/react';
import { MdAdd } from 'react-icons/md';
import DrawerComponent from './drawer';

type Props = {
  setCollbackDrawer?: Dispatch<SetStateAction<boolean>>;
};

const CreateProfileComponent: React.FC<Props> = ({ setCollbackDrawer }) => {
  return (
    <>
      <DrawerComponent
        setCollbackDrawer={setCollbackDrawer}
        Btn={
          <Button colorPalette="green" variant="surface">
            <MdAdd />
            Створити профіль
          </Button>
        }
      />
    </>
  );
};

export default CreateProfileComponent;
