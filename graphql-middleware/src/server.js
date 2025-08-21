const express = require('express');
const { ApolloServer } = require('apollo-server-express');
const typeDefs = require('./schema/schema');
const resolvers = require('./schema/resolvers');

const startServer = async () => {

    const app = express();
    const server = new ApolloServer({
        typeDefs,
        resolvers,
        context: ({ req }) => {
            const authHeader = req.headers.authorization || '';
            const token = authHeader.replace('Bearer ', '');

            // Optional: Verify JWT here (or just forward it)
            // const decoded = jwt.verify(token, YOUR_SECRET);

            return { token };
          }
    });

    await server.start();
    server.applyMiddleware({app});

    app.listen(4000, () => {
        console.log('server running at http://localhost:4000/graphql')
    });
};

startServer().catch((error) => {
    console.error('Error starting the server:', error)
});