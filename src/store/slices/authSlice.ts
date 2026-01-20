import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

interface AuthState {
  user: any;
  token: string | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  token: null,
  isLoading: false,
  error: null,
};

export const login = createAsyncThunk(
  'auth/login',
  async (credentials: any, { rejectWithValue }) => {
    try {
      console.log('Request started');


      const response = await axios.post('https://api-staging.rydeu.com/api/login', credentials);


      //console.log('Response Data ', JSON.stringify(response.data, null, 2));
      //console.log(' data statussss ', response.status);

      const { data } = response;

      if (data.status && data.status !== 200) {
        throw new Error(data.message || 'Login failed');
      }
      const token = data.token || data.data?.token;
      const user = data.user || data.data?.user || data;

      if (token) {
        await AsyncStorage.setItem('userToken', token);
      } else {

      }
      if (user) {
        await AsyncStorage.setItem('userData', JSON.stringify(user));
      }

      return { token, user };
    } catch (error: any) {

      if (error.response && error.response.data) {
        //console.error('Responsesss of error ---------------- ', JSON.stringify(error.response?.data, null, 2));
        return rejectWithValue(error.response.data.message || JSON.stringify(error.response.data));
      }

      return rejectWithValue(error.message);
    }
  }
);

export const loadUser = createAsyncThunk('auth/loadUser', async (_, { rejectWithValue }) => {
  try {
    const token = await AsyncStorage.getItem('userToken');
    const user = await AsyncStorage.getItem('userData');
    if (token && user) {
      return { token, user: JSON.parse(user) };
    }
    return rejectWithValue('No user found');
  } catch (e) {
    return rejectWithValue('Failed to load user');
  }
});

export const logout = createAsyncThunk('auth/logout', async () => {
  await AsyncStorage.removeItem('userToken');
  await AsyncStorage.removeItem('userData');
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false;
        state.token = action.payload.token;
        state.user = action.payload.user;
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(loadUser.fulfilled, (state, action) => {
        state.token = action.payload.token;
        state.user = action.payload.user;
      })
      .addCase(logout.fulfilled, (state) => {
        state.token = null;
        state.user = null;
      });
  },
});

export const { clearError } = authSlice.actions;
export default authSlice.reducer;
