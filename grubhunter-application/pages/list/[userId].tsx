import { GetServerSideProps } from 'next';
import { getSession } from 'next-auth/react';
import Head from 'next/head';

interface Props {
  savedLocations: unknown[]; 
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getSession(context);
  const { userId } = context.params as { userId: string };

  
  const user = session?.user as { fdlst_private_userId?: string } | undefined;
  const sessionUserId = user?.fdlst_private_userId;
  
  if (!session || sessionUserId !== userId) {
    return {
      redirect: {
        destination: '/',
        permanent: false, 
      },
    };
  }

  return {
    props: {
      savedLocations: [], 
    },
  };
};

export default function UserList({ savedLocations }: Props) {
  return (
    <>
      <Head>
        <title>Your Wish List | Grubhunter</title>
      </Head>
      <div style={{ padding: '2rem 0' }}>
        <h1>Your Saved Locations</h1>
        
        {savedLocations.length === 0 ? (
          <p style={{ marginTop: '1rem', color: '#666' }}>
            You haven saved any locations yet!
          </p>
        ) : (
          <ul>
            <li>Placeholder Restaurant</li>
          </ul>
        )}
      </div>
    </>
  );
}