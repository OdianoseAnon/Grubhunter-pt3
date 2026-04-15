import Head from 'next/head';
import { GetServerSideProps } from 'next';
import { dbConnect } from '../../middleware/database';
import { findLocationsById } from '../../mongoose/locations/services';
import { LocationType } from '../../mongoose/locations/schema';
import { LocationDetails } from '../../components/location-details';

interface Props {
  location: string | null;
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  await dbConnect();
  const locationId = context.params?.locationId as string;
  
  let location: LocationType | null = null;
  try {
    const locations = await findLocationsById([locationId]);
    if (locations.length > 0) {
      location = locations[0];
    }
  } catch (err) {
    console.log(err);
  }

  if (!location) {
    return { notFound: true };
  }

  return {
    props: {
      location: JSON.stringify(location),
    },
  };
};

export default function LocationPage({ location }: Props) {
  if (!location) return null;
  
  const parsedLocation: LocationType = JSON.parse(location);
  const title = `Grubhunter - ${parsedLocation.name}`;

  return (
    <>
      <Head>
        <title>{title}</title>
      </Head>
      <div>
        <h1>{parsedLocation.name}</h1>
        <LocationDetails location={parsedLocation} />
      </div>
    </>
  );
}