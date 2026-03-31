import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from "react-redux";
import { applyMiddleware, createStore } from "redux";
import  {thunk}  from "redux-thunk";
//outil dev
import { composeWithDevTools } from "redux-devtools-extension";
import logger from "redux-logger";
import rootReducer from './reducer/rootReducer';

const store = createStore(
  rootReducer,
  composeWithDevTools(applyMiddleware(thunk, logger))
);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
    <App />
    </Provider>
  </StrictMode>,
)
