const axios = require('axios');
const { GraphQLError } = require('graphql');

const safeRequest = async ({ method, url, token, data = null, headers = {} }) => {
  try {
    const config = {
      method,
      url,
      headers: {
        Authorization: token ? `Bearer ${token}` : '',
        ...headers
      },
      data
    };

    const response = await axios(config);
    return response.data;

  } catch (error) {
    const status = error.response?.status;

    if (status === 401 || status === 403) {
      throw new GraphQLError('Access denied: Invalid or expired token', {
        extensions: {
          code: 'UNAUTHORIZED',
          httpStatus: 401
        }
      });
    }

    if (status === 404) {
      throw new GraphQLError('Resource not found', {
        extensions: {
          code: 'NOT_FOUND',
          httpStatus: 404
        }
      });
    }

    throw new GraphQLError('Unexpected error from backend service', {
      extensions: {
        code: 'INTERNAL_SERVER_ERROR',
        details: error.message,
        statusCode: status
      }
    });
  }
};

module.exports = { safeRequest };
