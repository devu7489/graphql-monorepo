const { gql } = require('apollo-server-express');

const typeDefs = gql`

    type User {
        id: ID!
        name: String!
        email: String!
        orders: [Order]
    }

    type Order {
        id: ID!
        total: Float!
    }

    type Query {
        user(id: ID!): User
        users(id: ID!): [User]
    }
`;

module.exports = typeDefs;
