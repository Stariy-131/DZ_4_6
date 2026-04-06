import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "../api/axiosBaseApi";
import { act } from "react";

export const registerUser = createAsyncThunk(
    "register", // - названия события-действия
    async (userData) => {
        try {
            const response = await api.post("/api/auth/register", userData);
            return response.data;
        } catch (error) {
            console.error("Registration failed:", error.response?.data || error.message);
        }
    }
);

export const loginUser = createAsyncThunk(
    "login",
    async (credentials) => {
        try {
            const response = await api.post("/api/auth/login", credentials);
            return response.data;
        } catch (error) {
            console.error("Login failed:", error.response?.data || error.message);
        }
    }
);


const Logick = createSlice({
    name: "auth",
    initialState: {
        user: null,
        email: null,
        password: null,
        loading: false,
        error: null
    },
    extraReducers: (builder) => {
        builder
            .addCase(registerUser.pending, (state) => {
                state.loading = true;
            })
            .addCase(registerUser.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload.username;
                state.email = action.payload.email;
                state.password = action.payload.password;
            })
            .addCase(registerUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })

            .addCase(loginUser.pending, (state) => {
                state.loading = true;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.email = action.payload.email;
                state.password = action.payload.password;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            });
    }
});

export default Logick.reducer;