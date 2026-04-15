import Link from 'next/link';
import { LocationType } from '../../mongoose/locations/schema';
import styles from './index.module.css';

interface Props {
  location: LocationType;
}

export const LocationsListItem = ({ location }: Props) => {
  return (
    <li className={styles.root}>
      {/* This link will 404 for now until we build the dynamic detail page later */}
      <Link href={`/location/${location.location_id}`}>
        <h2>{location.name}</h2>
        <small>{location.cuisine} in {location.borough}</small>
      </Link>
    </li>
  );
};