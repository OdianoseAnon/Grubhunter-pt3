import gql from 'graphql-tag';

export const mutations = gql`
  type Mutation {
    addWishlist(user_id: String!, location_id: String!): Location
    removeWishlist(user_id: String!, location_id: String!): Location
  }
`;