const axios = require('axios');
const { safeRequest } = require('../safeRequest');

const getUserWithOrders = async (id, token) => {
  const user = await safeRequest({
    method: 'GET',
    url: `http://localhost:8080/api/users/${id}`,
    token
  });
  const orders = await safeRequest({
    method: 'GET',
    url: `http://localhost:8081/api/orders/user/${id}`,
    token
  });

  return {
    ...user,
    orders
  };
};

module.exports = { getUserWithOrders };