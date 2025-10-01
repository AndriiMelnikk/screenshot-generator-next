'use client';

import { Dispatch, SetStateAction, useState } from 'react';
import { Button } from '@chakra-ui/react';
import { MdAdd } from 'react-icons/md';
import DrawerComponent from './drawer';
import { Profile } from '@/types/profile';

type Props = {
  controlDrawer: {
    open: boolean;
    setOpen: (e: boolean) => void;
  };
  setCollbackDrawer?: Dispatch<SetStateAction<boolean>>;
};

const CreateProfileComponent: React.FC<Props> = ({ controlDrawer, setCollbackDrawer }) => {
  return (
    <>
      <DrawerComponent
        controlDrawer={{ open: controlDrawer.open, setOpen: controlDrawer.setOpen }}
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
