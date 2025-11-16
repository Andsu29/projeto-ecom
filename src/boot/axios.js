import { defineBoot } from "#q-app/wrappers";
import axios from "axios";
import { Notify } from "quasar";

const api = axios.create({ baseURL: "http://localhost:8000/api" });
const api_erp = axios.create({ baseURL: "http://localhost:5000" });

function getTokens() {
  return {
    access: localStorage.getItem("access_token"),
    refresh: localStorage.getItem("refresh_token"),
  };
}

function setAuthHeader(token) {
  if (token) {
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common["Authorization"];
  }
}

const tokens = getTokens();
setAuthHeader(tokens.access);

let isRefreshing = false;
let failedQueue = [];

function processQueue(error, token = null) {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
}

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const originalRequest = error.config;

    if (
      error.response &&
      error.response.status === 401 &&
      !originalRequest._retry
    ) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers["Authorization"] = "Bearer " + token;
            return api(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      const refreshToken = localStorage.getItem("refresh_token");

      if (!refreshToken) {
        isRefreshing = false;
        Notify.create({
          type: "negative",
          message: "Sessão expirada, faça login novamente.",
        });
        return Promise.reject(error);
      }

      return new Promise((resolve, reject) => {
        api
          .post("token/refresh/", { refresh: refreshToken })
          .then(({ data }) => {
            localStorage.setItem("access_token", data.access);
            setAuthHeader(data.access);
            originalRequest.headers["Authorization"] = "Bearer " + data.access;
            processQueue(null, data.access);
            resolve(api(originalRequest));
          })
          .catch((err) => {
            processQueue(err, null);
            Notify.create({
              type: "negative",
              message: "Sessão expirada, faça login novamente.",
            });
            reject(err);
          })
          .finally(() => {
            isRefreshing = false;
          });
      });
    }

    return Promise.reject(error);
  }
);

export default defineBoot(({ app }) => {
  app.config.globalProperties.$axios = axios;
  app.config.globalProperties.$api = api;
  app.config.globalProperties.$api_erp = api_erp;
});

export { api, api_erp };
