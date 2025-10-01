'use client';

import { Grid, Text } from '@chakra-ui/react';
import ProfilesTable from '@/components/profiles/table';
import SearchComponent from '@/components/profiles/search';
import CreateProfileComponent from '@/components/profiles/create-profile';
import { useEffect, useState } from 'react';
import { getProfiles } from '@/services/get-profiles';

import { toaster } from '@/components/ui-settings/toaster';
import { Profile } from '@/types/profile';

export default function Profiles() {
  const [updateTable, setUpdateTable] = useState(false);
  const [pagination, serPagination] = useState(1);
  const [loding, setLoading] = useState(false);
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [openCreate, setOpenCreate] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);

  useEffect(() => {
    GetProfiles();
  }, [updateTable, pagination]);

  const GetProfiles = async () => {
    setLoading(true);
    try {
      await getProfiles({ page: pagination }).then((res) => {
        setProfiles(res.profiles);
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Сталася невідома помилка';

      toaster.create({
        description: message,
        type: 'error',
        closable: true,
      });
    }
    setLoading(false);
  };

  return (
    <>
      <Text textStyle="2xl" textAlign="center" margin="10px 0">
        Профілі
      </Text>
      <Grid templateColumns="1fr 200px" gap="6" margin="10px 0">
        <SearchComponent />
        <CreateProfileComponent
          setCollbackDrawer={setUpdateTable}
          controlDrawer={{ open: openCreate, setOpen: setOpenCreate }}
        />
      </Grid>
      <ProfilesTable
        loding={loding}
        controlDrawer={{ open: openEdit, setOpen: setOpenEdit }}
        profiles={profiles}
      />
    </>
  );
}
