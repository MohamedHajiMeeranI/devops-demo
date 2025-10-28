import { configureStore, createSlice } from "@reduxjs/toolkit"; import storage from "redux-persist/lib/storage";
import { persistReducer, persistStore } from "redux-persist"; import { combineReducers } from "redux";

const cartSlice = createSlice({ name: "cart",
initialState: { items: [] }, reducers: {

ADD_ITEM: (state, action) => { const item = action.payload;
const existing = state.items.find(i => i.id === item.id); if (existing) {
existing.qty += item.qty;
} else { state.items.push(item);
}
},
REMOVE_ITEM: (state, action) => {
state.items = state.items.filter(i => i.id !== action.payload);
},
UPDATE_QTY: (state, action) => { const { id, qty } = action.payload;
const existing = state.items.find(i => i.id === id); if (existing) {
existing.qty = qty;
}
}
}
});


export const { ADD_ITEM, REMOVE_ITEM, UPDATE_QTY } = cartSlice.actions;


// persist config

const persistConfig = { key: "root",
storage,
};


const rootReducer = combineReducers({ cart: cartSlice.reducer
});


const persistedReducer = persistReducer(persistConfig, rootReducer);


export const store = configureStore({ reducer: persistedReducer
});


export const persistor = persistStore(store);

