const userService = require('../services/userService')

const resolvers = {
    Query: {
        user: async(_, { id }, context) => {
            const token = context.token;
            return await userService.getUserWithOrders(id, token);
        },
        users: (_, { id }) => {
            return [
                     { id: 1, name: "Alice", email: "abc", orders: [] },
                     { id: 2, name: "Bob", email: "abc", orders: []  },
                     { id: 3, name: "Charlie", email: "abc", orders: []  }
           ];
        },
    },
};

module.exports = resolvers;