import { createSlice } from '@reduxjs/toolkit'

// Slice = state + reducers לתחום אחריות מסוים (כאן: counter)
const initialState = { value: 0 }

const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment: (state) => { state.value += 1 },
    decrement: (state) => { state.value -= 1 },
    // דוגמה לפעולה עם payload: הוספה במספר נתון
    addBy: (state, action) => { state.value += action.payload }
  }
})

export const { increment, decrement, addBy } = counterSlice.actions
export default counterSlice.reducer
