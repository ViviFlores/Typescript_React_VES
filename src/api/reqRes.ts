import axios from "axios";

export const reqResApi = axios.create({
    baseURL: 'https://reqres.in/api',
    headers: {
        'x-api-key': 'reqres_8fa2fe0314634161bed9d8142f867fbe'
    }
})