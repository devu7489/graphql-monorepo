import { createSlice, createAsyncThunk  } from '@reduxjs/toolkit';

// Load token from localStorage if present
const storedToken = localStorage.getItem('token');

export const authLogin = createAsyncThunk(
    'auth/login',
    async ({ username, password}, thunkAPI) => {
        const response = await fetch('http://localhost:8080/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({userName: username, password})
        });

        if (!response.ok) {
          const errorData = await response.json();
          return thunkAPI.rejectWithValue(errorData.message || 'Login failed');
        }

        const data = await response.json();
        return data;
    }
)

const authSlice = createSlice({
  name: 'auth',
  initialState: {
      token: storedToken || null,
      isLoading: false,
      error: null,
      isLoggedIn: !!storedToken,
    },
  reducers: {
    logout: (state) => {
      state.token = null;
      state.isLoggedIn = false;
      localStorage.removeItem('token');
    },
  },
  extraReducers: (builder) => {
    builder
        .addCase(authLogin.pending, (state) => {
            state.isLoading = true
            state.error = null
        })
        .addCase(authLogin.fulfilled, (state, action) => {
            state.isLoading = false;
            state.token = action.payload.token;
            state.isLoggedIn = true;
            localStorage.setItem('token', action.payload.token);
        })
        .addCase(authLogin.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload || action.error.message;
        })
  }
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;