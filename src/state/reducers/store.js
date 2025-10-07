import { applyMiddleware, createStore } from "redux";
import {thunk} from "redux-thunk";  // ✅ small fix here too
import reducers from "./index";   // ✅ fixed path

const store = createStore(
    reducers,
    {},
    applyMiddleware(thunk)
);
export default store;