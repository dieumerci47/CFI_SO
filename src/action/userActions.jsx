export const GET_USER = "GET_USER";

export const getUser = (userData) => ({
    type: GET_USER,
    payload: userData
  });