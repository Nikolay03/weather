import { configureStore } from '@reduxjs/toolkit'
import rootReducer from './reducers'
import { createPromise } from 'redux-promise-middleware'
import { createLogger } from 'redux-logger'
import {
  persistStore,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist'

const logger = createLogger({ collapsed: true })

const promise = createPromise({
  promiseTypeSuffixes: ['PENDING', 'FULFILLED', 'REJECTED'],
})

export const store = configureStore({
  reducer: rootReducer,
  devTools: import.meta.env.MODE !== 'production',
  middleware: (getDefault) =>
    getDefault({
      thunk: true,
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    })
      .prepend(promise)
      .concat(logger),
})

export const persistor = persistStore(store)
