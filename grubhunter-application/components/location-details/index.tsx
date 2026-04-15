import { LocationType } from '../../mongoose/locations/schema';
import styles from './index.module.css';

interface Props {
  location: LocationType;
}

export const LocationDetails = ({ location }: Props) => {
  if (!location) return null;
  return (
    <ul className={styles.root}>
      <li><strong>Address:</strong> {location.street}, {location.borough} {location.zipcode}</li>
      <li><strong>Cuisine:</strong> {location.cuisine}</li>
      <li><strong>Grade:</strong> {location.grade}</li>
    </ul>
  );
};