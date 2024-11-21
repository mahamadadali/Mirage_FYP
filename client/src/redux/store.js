import { configureStore, combineReducers } from '@reduxjs/toolkit'
import userReduser from "./user/userSlice.js";
import helpReducer from './help/helpSlice'; 
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage";


const rootReducer = combineReducers({
  user: userReduser,
  help: helpReducer,
});

const persistConfig = {
  key: "root",
  storage,
  version : 1,
};

const persistedReducer = persistReducer(persistConfig, rootReducer);



export const store = configureStore({
      reducer: persistedReducer,
      Middleware: (getDefaultMiddleware) => getDefaultMiddleware({
      serializableCheck: false

    }),
    
});

export const persistor = persistStore(store);