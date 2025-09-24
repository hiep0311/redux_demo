import { configureStore, createSlice } from "@reduxjs/toolkit";
//load du lieu tu localstarage
const loadState = () => {
    try {
        const savedState = localStorage.getItem("reduxState");
        if (savedState === null) return undefined; // Không có dữ liệu thì để Redux dùng state mặc định
        return JSON.parse(savedState); // Parse JSON để lấy lại object state
    } catch (err) {
        return undefined;
    }
};


// luu du lieu vao localstorage
const savedState = (state) => {
    try {
        localStorage.setItem("reduxState", JSON.stringify(state));
    } catch (err) {
        console.error("don't save", err);
    }
};

// tao slice chua state, reducer, action
const counterSlice = createSlice({
    name: "counter",
    initialState: { value: 0 }, // state ban dau
    reducers: {
        increment: (state) => {
            state.value +=1;// tang 1
        },
        decrement: (state) => {
            state.value -=1; // giam 1
        },
        reset: (state) => {
            state.value = 0; // ve 0
        },
    },
});

export const { increment, decrement, reset } = counterSlice.actions;
// dung peristed state khi khoi tao store
const store = configureStore({
  reducer: {
    counter: counterSlice.reducer,
  },

  preloadedState: loadState(),
});

// moi khi state thay doi thi luu vao localstorage
store.subscribe (() => {
    savedState(store.getState());
});

export default store;
