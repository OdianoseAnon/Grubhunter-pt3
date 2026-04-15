import { updateWishlist } from '../../mongoose/locations/services';

interface WishlistArgs {
  user_id: string;
  location_id: string;
}

export const mutationResolvers = {
  addWishlist: async (_: unknown, args: WishlistArgs) => {
    return await updateWishlist(args.location_id, args.user_id, 'add');
  },
  
  removeWishlist: async (_: unknown, args: WishlistArgs) => {
    return await updateWishlist(args.location_id, args.user_id, 'remove');
  }
};