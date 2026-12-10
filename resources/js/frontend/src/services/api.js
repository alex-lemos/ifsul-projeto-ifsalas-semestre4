import axios from "axios";

const axiosClient = axios.create();

axiosClient.defaults.withCredentials = true
axiosClient.defaults.withXSRFToken = true;
axiosClient.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';

axiosClient.interceptors.request.use((config) => {
    config.headers.Accept = "application/json";
    return config;
});

axiosClient.interceptors.response.use(
    (response) => {return response},
    (error) => {
        console.error('Axios:', error)
        throw error;
    }
);

export {axiosClient};
