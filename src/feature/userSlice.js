import { createSlice, createAsyncThunk, isRejected, isPending } from '@reduxjs/toolkit';
import axios from 'axios';



export const fetchUsers = createAsyncThunk("users/fetchUsers", async () => {
  const res = await axios.get("https://6900a037ff8d792314babe99.mockapi.io/curd");
  console.log("API Response:", res.data);
  return res.data;
});

export const createUsers = createAsyncThunk(
  'users/createUser',
  async (data, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        'https://6900a037ff8d792314babe99.mockapi.io/curd',
        data,
        {
          headers: { 'Content-Type': 'application/json' }
        }
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const updateUser = createAsyncThunk(
  'user/updateUser',
  async (data, { rejectWithValue }) => {
    try {
      const response = await axios.put(
        `https://6900a037ff8d792314babe99.mockapi.io/curd/${data.id}`, 
        data
      );
      return response.data; 
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteUser=createAsyncThunk(
  'user/deleteUser' , async(id)=>{
    try {
      const response= await axios.delete(`https://6900a037ff8d792314babe99.mockapi.io/curd/${id}`)
      console.log(id    );
      
      return response.data
    } catch (error) {
      return error.message
      
    }
  }
)

const userSlice = createSlice({
  name: 'users',
  initialState: {
    users: [],
    loading: false,
    error: null,
  },
  reducers: {
    
  },
  extraReducers: (builder) => {
    builder
      // .addCase(fetchUsers.pending, (state) => {
      //   state.loading = true;
      // })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      // .addCase(fetchUsers.rejected, (state, action) => {
      //   state.loading = false;
      //   state.error = action.error.message;
      // })
      // .addCase(createUsers.pending,(state)=>{
      //   state.loading=true;
      // })
      .addCase(createUsers.fulfilled,(state,action)=>{
        state.loading=false;
        state.users.push(action.payload);
      })
      // .addCase(createUsers.rejected,(state,action)=>{
      //   state.loading=false;
      //   state.users=action.error.message;
      // })
      //
  //     .addCase(updateUser.pending,(state)=>{
  //       state.loading=true
  // })
 .addCase(updateUser.fulfilled, (state, action) => {
  state.loading = false;
  const index = state.users.findIndex((u) => u.id === action.payload.id);
  if (index !== -1) {
    state.users[index] = action.payload; 
  }
})
.addCase(deleteUser.fulfilled, (state, action) => {
  state.loading = false;
  state.users = state.users.filter((user) => user.id !== action.payload);
})
//  .addCase(updateUser.rejected,(state,action)=>{
//         state.loading=false;
//         state.users=action.error.message;
//       })

      //

      .addMatcher(isPending(fetchUsers,deleteUser,updateUser,createUsers),(state)=>{
        state.loading=true;
      })
//      .addCase(deleteUser.pending, (state) => {
//   state.loading = true;

// })
// .addCase(deleteUser.rejected, (state, action) => {
//   state.loading = false;
//   state.error = action.error.message;
// })

.addMatcher(isRejected(deleteUser,updateUser,fetchUsers,createUsers),(state,action)=>{
  state.loading=false;
  state.error=action.error.message;
})

 .addDefaultCase((state, action) => {
        console.log("Unhandled action type:", action.type);
      });
  },
});

export default userSlice.reducer;
