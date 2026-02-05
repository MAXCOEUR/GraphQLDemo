import { makeExecutableSchema } from '@graphql-tools/schema';
import { Bar } from '../models/Bar';

export const typeDefs = `#graphql
  type Bar {
    id: ID!
    name: String!
    address: String!
    rating: Float
    lat: Float
    long: Float
  }

  type Query {
    bars: [Bar]
    bar(id: ID!): Bar
  }

  type Mutation {
    addBar(name: String!, address: String!, rating: Float, lat: Float!, long: Float!): Bar
    updateBar(id: ID!, name: String, rating: Float): Bar
    deleteBar(id: ID!): Bar
  }
`;

export const resolvers = {
  Query: {
    bars: async () => await Bar.find(),
    bar: async (_, { id }) => await Bar.findById(id),
  },
  Mutation: {
    addBar: async (_, args) => await new Bar(args).save(),
    updateBar: async (_, { id, ...updates }) => 
      await Bar.findByIdAndUpdate(id, updates, { new: true }),
    deleteBar: async (_, { id }) => await Bar.findByIdAndDelete(id),
  },
};

export const schema = makeExecutableSchema({ typeDefs, resolvers });