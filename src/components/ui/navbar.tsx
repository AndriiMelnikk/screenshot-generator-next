'use client';
import { PATH } from '@/constants/paths';
import { STORAGE_KEYS } from '@/constants/storage';
import { ActionBar, Button, Portal } from '@chakra-ui/react';
import Link from 'next/link';
import { redirect, usePathname } from 'next/navigation';

import { GoPeople } from 'react-icons/go';
import { HiPhoto } from 'react-icons/hi2';
import { MdOutlineLogout } from 'react-icons/md';

const navItems = [
  { name: 'Створити скріншот', path: PATH.home, icon: HiPhoto },
  { name: 'Всі профілі', path: PATH.profiles, icon: GoPeople },
];

const Navbar = () => {
  const pathname = usePathname();

  const logout = () => {
    localStorage.removeItem(STORAGE_KEYS.TOKEN);
    redirect(PATH.login);
  };

  return (
    <ActionBar.Root open>
      <Portal>
        <ActionBar.Positioner>
          <ActionBar.Content>
            {navItems.map((item) => (
              <Link href={item.path} key={item.path}>
                <Button
                  variant={pathname === item.path ? 'surface' : 'outline'}
                  size="sm"
                  colorPalette="blue"
                >
                  <item.icon />
                  {item.name}
                </Button>
              </Link>
            ))}
            <ActionBar.Separator />
            <Button size="sm" colorPalette="red" variant="outline" onClick={logout}>
              <MdOutlineLogout />
              Вихід
            </Button>
          </ActionBar.Content>
        </ActionBar.Positioner>
      </Portal>
    </ActionBar.Root>
  );
};

export default Navbar;
