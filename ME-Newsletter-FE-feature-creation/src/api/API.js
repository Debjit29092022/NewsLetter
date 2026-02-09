import HELPERS from "../Utils/Helpers";
const baseUrl = "http://20.193.153.222:8000/api/v1/";

const API = {
  test: () => {
    return HELPERS.request({
      method: "GET",
      url: `${baseUrl}practical-list/`,
      headers: { "Content-Type": "application/json" },
    });
  },
  practicalList: () => {
    return HELPERS.request({
      method: "GET",
      url: `${baseUrl}practical-list/`,
      headers: { "Content-Type": "application/json" },
    });
  },
  practicalDetails: (slug) => {
    return HELPERS.request({
      method: "GET",
      url: `${baseUrl}practical-detail${slug}/`,
      headers: { "Content-Type": "application/json" },
    });
  },
  practicalRecentList: () => {
    return HELPERS.request({
      method: "GET",
      url: `${baseUrl}practical-recent-list/`,
      headers: { "Content-Type": "application/json" },
    });
  },
  newsLetterListing: () => {
    return HELPERS.request({
      method: "GET",
      url: `${baseUrl}news-letter-list/`,
      headers: { "Content-Type": "application/json" },
    });
  },
  newsLetterRecentList: () => {
    return HELPERS.request({
      method: "GET",
      url: `${baseUrl}news-letter-recent-list/`,
      headers: { "Content-Type": "application/json" },
    });
  },
  newsLetterDetails: (slug) => {
    return HELPERS.request({
      method: "GET",
      url: `${baseUrl}news-letter-detail/${slug}/`,
      headers: { "Content-Type": "application/json" },
    });
  },
  updateRecentList: (slug) => {
    return HELPERS.request({
      method: "GET",
      url: `${baseUrl}update-recent-list/`,
      headers: { "Content-Type": "application/json" },
    });
  },
  updateLists: () => {
    return HELPERS.request({
      method: "GET",
      url: `${baseUrl}update-list/`,
      headers: { "Content-Type": "application/json" },
    });
  },
  updateDetails: (slug) => {
    return HELPERS.request({
      method: "GET",
      url: `${baseUrl}update-detail/${slug}/`,
      headers: { "Content-Type": "application/json" },
    });
  },
  prevList: (region, page) => {
    return HELPERS.request({
      method: "GET",
      url: `${baseUrl}update-list/?region=${region}&page=${page}`,
      headers: { "Content-Type": "application/json" },
    });
  },
  subscribe: (data) => {
    const form_data = HELPERS.converToFormData(data);
    return HELPERS.request({
      method: "POST",
      url: `${baseUrl}subscribe/`,
      data: form_data,
      headers: { "Content-Type": "application/json" },
    });
  },
};

export default API;
