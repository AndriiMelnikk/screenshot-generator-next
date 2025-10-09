'use client';

import { Grid, Text } from '@chakra-ui/react';
import ProfilesTable from '@/components/profiles/table';
import SearchComponent from '@/components/profiles/search';
import CreateProfileComponent from '@/components/profiles/create-profile';
import { useCallback, useEffect, useState } from 'react';
import { getProfiles } from '@/services/profile';

import { toaster } from '@/components/ui-settings/toaster';
import { Profile } from '@/types/profile';
import CleanCash from '@/components/profiles/clean-cash';

export default function Profiles() {
  const [updateTable, setUpdateTable] = useState(false);
  const [search, serSearch] = useState('');
  const [loding, setLoading] = useState(false);
  const [profiles, setProfiles] = useState<Profile[]>([]);

  const GetProfiles = useCallback(async () => {
    setLoading(true);
    try {
      await getProfiles({ search }).then((res) => {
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
  }, [search]);

  useEffect(() => {
    GetProfiles();
  }, [updateTable, search, GetProfiles]);

  return (
    <>
      <Text textStyle="2xl" textAlign="center" margin="10px 0">
        Профілі
      </Text>
      <Grid templateColumns="200px 1fr 200px" gap="6" margin="10px 0">
        <CleanCash />
        <SearchComponent search={search} serSearch={serSearch} />
        <CreateProfileComponent setCollbackDrawer={setUpdateTable} />
      </Grid>
      <ProfilesTable loding={loding} profiles={profiles} setCollbackDrawer={setUpdateTable} />
    </>
  );
}
