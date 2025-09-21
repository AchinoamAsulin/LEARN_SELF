import { configureStore } from '@reduxjs/toolkit'
import counterReducer from './features/counter/counterSlice.js'

// יצירת ה-Store הראשי שמרכז את כל ה-Slices
export const store = configureStore({
  reducer: {
    counter: counterReducer
  }
})
