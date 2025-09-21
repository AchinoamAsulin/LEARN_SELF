import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { increment, decrement, addBy } from './counterSlice.js'

// קומפוננטה שמדגימה שימוש ב-useSelector לקריאה מה-Store ו-useDispatch לשליחת Actions
export default function Counter() {
  const value = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()
  const [step, setStep] = useState(5)

  return (
    <div className="card" dir="rtl">
      <h2>מונה גלובלי (Redux Store)</h2>

      <div className="row">
        <button onClick={() => dispatch(decrement())}>-</button>
        <strong style={{ minWidth: 48, textAlign: 'center' }}>{value}</strong>
        <button onClick={() => dispatch(increment())}>+</button>
      </div>

      <div style={{ marginTop: 12 }}>
        <label>
          הוספה לפי ערך:{" "}
          <input
            type="number"
            value={step}
            onChange={(e) => setStep(Number(e.target.value || 0))}
            style={{ width: 80 }}
          />
        </label>
        <button style={{ marginInlineStart: 8 }} onClick={() => dispatch(addBy(step))}>
          הוסף {step}
        </button>
      </div>

      <p style={{ marginTop: 12 }}>
        הסבר קצר: בלחיצה על הכפתורים אנחנו שולחים <code>Action</code> עם <code>dispatch</code>.
        ה-<code>Reducer</code> מעדכן את ה-<code>state</code> ב-<code>Store</code>, והקומפוננטה מתרנדרת מחדש.
      </p>
    </div>
  )
}
