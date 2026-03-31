import { combineReducers } from "redux";

import userReducer from "./userReducer";
/* import usersReducer from "./usersreducer";
import postReducer from "./postReducer"; */

export default combineReducers({ userReducer });