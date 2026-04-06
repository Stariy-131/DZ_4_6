import axios from "axios";

export const api = axios.create({
    baseURL: "https://nu.tipo.lol",
    headers: {
        "Content-Type": "application/json"
    }
})