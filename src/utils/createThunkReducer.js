import createReducer from './createReducer.js'
import { persistReducer } from 'redux-persist'
import storage from 'redux-persist/lib/storage'
import hardSet from 'redux-persist/lib/stateReconciler/hardSet'

const defaultState = { data: null, error: null, loading: false, failed: false }

export const createThunkReducer = (actionName) =>
  createReducer(defaultState, {
    [`${actionName}_PENDING`](s) {
      return { ...s, loading: true, failed: false }
    },
    [`${actionName}_FULFILLED`](s, a) {
      return {
        ...s,
        data: a.payload,
        lastWorkingData: a.payload,
        error: null,
        loading: false,
        failed: false,
      }
    },
    [`${actionName}_REJECTED`](s, a) {
      return {
        ...s,
        error: a?.payload?.message ?? String(a.payload ?? ''),
        loading: false,
        failed: true,
      }
    },
    [`${actionName}_CLEAR`]() {
      return defaultState
    },
  })

export const createPersistedThunkReducer = (actionName) => {
  const baseReducer = createThunkReducer(actionName)
  return persistReducer(
    {
      key: `thunk:${actionName}`,
      version: 1,
      storage,
      whitelist: ['data'],
      stateReconciler: hardSet,
    },
    baseReducer
  )
}
