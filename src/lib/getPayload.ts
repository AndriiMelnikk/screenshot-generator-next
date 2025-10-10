import { NextRequest } from 'next/server';
import { verifyAccessToken } from '@/lib/jwt';

interface Res {
  id: string;
  name: string;
  exp: number;
}

const getPayload: (req: NextRequest) => Promise<Res> = async (req: NextRequest) => {
  const authHeader = req.headers.get('authorization');
  const accessToken = authHeader?.split(' ')[1];
  const { payload } = await verifyAccessToken(accessToken!);

  return {
    id: payload.id as string,
    name: payload.name as string,
    exp: payload.exp as number,
  };
};

export default getPayload;
