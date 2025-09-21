# Redux Demo – Noa (עברית)

דמו מוכן ל-React + Redux Toolkit על בסיס התוכן במצגת.
כולל: Store, Slice, שימוש ב-useSelector/useDispatch, ודוגמת Counter.

## איך מריצים
1. ודאי שמותקן Node.js עדכני (מומלץ 18+).
2. התקיני תלותים:
   ```bash
   npm install
   ```
3. הריצי פיתוח:
   ```bash
   npm run dev
   ```
4. פתחי את הכתובת שמופיעה במסוף (בד״כ `http://localhost:5173`).

## מבנה הפרויקט
- `src/store.js` – יצירת ה-Store הראשי.
- `src/features/counter/counterSlice.js` – Slice לדוגמה.
- `src/features/counter/Counter.jsx` – קומפוננטת הדמו.
- `src/App.jsx` – מעטפת האפליקציה.
- `src/main.jsx` – נקודת כניסה + Provider.

## מה להדגים בסרטון (4–6 דקות)
- למה צריך Redux? (חנות מרכזית, זרימה חד-כיוונית).
- המושגים: Store / Action / Reducer / Dispatch / Selector.
- מעבר על הקוד: slice, store, שימוש בקומפוננטה.
- דמו: לחיצה על הכפתורים ושינוי הערך.
- הרחבה קצרה: addBy עם payload.

בהצלחה! 🎬
# LEARN_SELF
