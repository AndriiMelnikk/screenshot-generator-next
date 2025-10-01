'use client';
import { useState } from 'react';
import { Avatar, Button, Table } from '@chakra-ui/react';

import s from './style.module.css';
import DrawerComponent from './drawer';
import { FiEdit } from 'react-icons/fi';

const profiles = [
  {
    id: '1',
    img: 'https://cdn.myanimelist.net/r/84x124/images/characters/9/131317.webp?s=d4b03c7291407bde303bc0758047f6bd',
    name: 'Саске',
    lastname: 'Учіха',
  },
];

const ProfilesTable = () => {
  const [open, setOpen] = useState(false);
  return (
    <Table.ScrollArea borderWidth="1px" rounded="md">
      <Table.Root size="sm" stickyHeader>
        <Table.Header>
          <Table.Row bg="bg.subtle">
            <Table.ColumnHeader textAlign="center">Фото</Table.ColumnHeader>
            <Table.ColumnHeader textAlign="center">Імʼя</Table.ColumnHeader>
            <Table.ColumnHeader textAlign="center">Прізвище</Table.ColumnHeader>
            <Table.ColumnHeader textAlign="center">Редагувати</Table.ColumnHeader>
          </Table.Row>
        </Table.Header>

        <Table.Body>
          {profiles.map((item) => (
            <Table.Row key={item.id}>
              <Table.Cell textAlign="center">
                <Avatar.Root shape="square" size="lg">
                  <Avatar.Fallback name="Dan Abramov" />
                  <Avatar.Image src={item.img} />
                </Avatar.Root>
              </Table.Cell>
              <Table.Cell textAlign="center">{item.name}</Table.Cell>
              <Table.Cell textAlign="center">{item.lastname}</Table.Cell>
              <Table.Cell className={s.td_svg} textAlign="center">
                <DrawerComponent
                  name={item.name}
                  lastname={item.lastname}
                  id={item.id}
                  img={item.img}
                  Btn={
                    <Button variant="outline" size="sm">
                      <FiEdit size="16px" />
                    </Button>
                  }
                  controlDrawer={{ open, setOpen }}
                />
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    </Table.ScrollArea>
  );
};

export default ProfilesTable;
