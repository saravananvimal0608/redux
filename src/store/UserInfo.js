import { configureStore } from "@reduxjs/toolkit"
import userInfo from "../slice/UserSlice";

// create this to attach slice to store to use in index.js
const store = configureStore({
    reducer: {
        userInfo: userInfo,
    }
})
export default store