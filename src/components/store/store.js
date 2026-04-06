import { configureStore } from "@reduxjs/toolkit";
import Logick from "./auth.api";

export const store = configureStore({
    reducer: {
        auth: Logick
    }
})