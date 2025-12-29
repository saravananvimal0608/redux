import { createSlice } from "@reduxjs/toolkit";

 // set initial state
const initialState = {
    users: [
        { name: "Test User", email: "test@example.com" }
    ]
}

// creating slice

export const userSlice = createSlice({
    name: "users", //unique name:
    initialState, // initial state
    reducers: { // functions to handle state changes
        setUsers: (state, action) => { // state give old data(initialstate data) , action give new data
            state.users = [...state.users, action.payload] // add new data to old data
        },
        deleteUser: (state, action) => {
            state.users = state.users.filter((user, index) => index !== action.payload)
        }
    }
})

export const { setUsers,deleteUser } = userSlice.actions // export functions
export default userSlice.reducer // export reducer 