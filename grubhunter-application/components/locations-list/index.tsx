import { LocationType } from '../../mongoose/locations/schema';
import { LocationsListItem } from '../locations-list-item';
import styles from './index.module.css';

interface Props {
  locations: LocationType[];
}

export const LocationsList = ({ locations }: Props) => {
  return (
    <ul className={styles.root}>
      {locations.map((location) => (
        <LocationsListItem key={location.location_id} location={location} />
      ))}
    </ul>
  );
};