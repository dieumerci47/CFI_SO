import { GET_USER } from "@/action/userActions";

const initialState=null
export default function userReducer(state = initialState, action) {
    switch (action.type) {
      case GET_USER:
        return action.payload    //   user: action.payload;
        default:
  return state;
    }};