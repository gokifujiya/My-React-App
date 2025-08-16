import { createStore } from 'redux';
import counterReducer from './reducers';

// createStore is deprecated but fine for learning
const store =
  typeof window !== 'undefined' && window.__REDUX_DEVTOOLS_EXTENSION__
    ? createStore(counterReducer, window.__REDUX_DEVTOOLS_EXTENSION__())
    : createStore(counterReducer);

export default store;
