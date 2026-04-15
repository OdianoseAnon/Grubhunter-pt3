import Head from 'next/head';
import { dbConnect } from '../middleware/database';
import { findAllLocations } from '../mongoose/locations/services';
import { LocationType } from '../mongoose/locations/schema';
import { LocationsList } from '../components/locations-list';

export async function getStaticProps() {
  await dbConnect(); 
  
  let locations: LocationType[] = [];
  try {
    locations = await findAllLocations();
  } catch (err) {
    console.log(err); 
  }

  return {
    props: {
      locations: JSON.stringify(locations),
    },
  };
}

export default function Home({ locations }: { locations: string }) {
  const parsedLocations: LocationType[] = JSON.parse(locations);
  const title = "Grubhunter - All Locations";

  return (
    <>
      <Head>
        <title>{title}</title>
      </Head>
      <main>
        <h1>{title}</h1>
        <LocationsList locations={parsedLocations} />
      </main>
    </>
  );
}