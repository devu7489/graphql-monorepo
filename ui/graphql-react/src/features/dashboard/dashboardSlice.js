import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { logout } from '../auth/authSlice';

// GraphQL endpoint URL
const GRAPHQL_URL = 'http://localhost:4000/graphql'; // Adjust accordingly

const GET_ORDERS = `
  query {
    user(id: 1) {
      id
      name
      orders {
        id
        total
      }
    }
  }
`;

export const fetchDashboardData = createAsyncThunk(
  'dashboard/fetchData',
  async (token, thunkAPI) => {
    const response = await fetch(GRAPHQL_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        query: GET_ORDERS,
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch GraphQL data');
    }

    const json = await response.json();

    if (json.errors) {
      throw new Error(json.errors[0].message);
    }

    // Assuming data is in: { data: { getDashboardData: [...] } }
    return json.data.user.orders;
  }
);

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState: {
    data: null,
    isLoading: false,
    error: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboardData.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchDashboardData.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload;
      })
      .addCase(fetchDashboardData.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      })

      // action from other reducer to remove data from state
      .addCase(logout, (state, action) => {
        // Clear profile data when user logs out
        state.data = null;
      });;
  },
});

export default dashboardSlice.reducer;