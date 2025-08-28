import { combineReducers } from '@reduxjs/toolkit'
import * as STATES from '@/const/state.js'
import * as ACTION_TYPES from '@/const/actionTypes.js'
import { createPersistedThunkReducer } from '@/utils/createThunkReducer.js'

const rootReducer = combineReducers({
  [STATES.WEATHER]: createPersistedThunkReducer(ACTION_TYPES.WEATHER),
})

export default rootReducer
