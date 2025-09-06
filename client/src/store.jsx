import { configureStore } from "@reduxjs/toolkit";
import myreducer from "./cartSlice";

const store = configureStore({
    reducer: {
        todo: myreducer
    }
})
export default store;