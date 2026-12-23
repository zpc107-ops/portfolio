# האתר האישי של צביקה (Astro)

## עריכת תוכן
כל הטקסטים נמצאים בקובץ אחד: `src/content.ts`.
לפני שמעלים לאוויר צריך להחליף את כל מה שמסומן ב-`TODO`: שם מלא, מייל, קישור ל-LinkedIn ושנים בבית אקשטיין.
כדי להוסיף כפתור להורדת קורות חיים, שמים את הקובץ `cv.pdf` בתיקייה `public` ומגדירים `cvUrl: "/cv.pdf"`.

עיצוב: `src/styles/global.css`. מבנה העמוד: `src/pages/index.astro`.

## הרצה מקומית
```
npm install
npm run dev
```
האתר נפתח בכתובת http://localhost:4321 ומתעדכן בכל שמירה.

## העלאה לאוויר ב-Vercel (חינם)
1. פותחים ריפו חדש ב-GitHub (למשל `portfolio`) ומעלים אליו את התיקייה:
   ```
   git init
   git add .
   git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/zpc107-ops/portfolio.git
   git push -u origin main
   ```
2. ב-vercel.com לוחצים על Add New, בוחרים Project ומייבאים את הריפו. Vercel מזהה Astro לבד, אז פשוט לוחצים Deploy.
3. מעכשיו כל `git push` מעדכן את האתר אוטומטית.
4. אחרי שיש כתובת, מעדכנים את `site` בקובץ `astro.config.mjs`.

אם רוצים דומיין משלך, מוסיפים אותו ב-Vercel תחת Settings ואז Domains.

## קידום בחיפוש (SEO / חיפוש AI)
באתר כבר יש: תיאור מטא, קישור canonical, תמונת שיתוף (`public/og.png`), נתונים מובנים מסוג Person/ProfilePage עם קישורים ל-LinkedIn ול-GitHub, `sitemap.xml` ו-`robots.txt` שפתוח גם לסורקי AI.
אחרי שהאתר עולה לאוויר:
1. מעדכנים את `site` בקובץ `astro.config.mjs` לכתובת האמיתית. בלי זה, ה-sitemap והקישורים יצביעו על example.com.
2. נכנסים ל-Google Search Console (search.google.com/search-console), מוסיפים את האתר ושולחים את `sitemap.xml`.
3. שמים את הכתובת של האתר בפרופיל ה-LinkedIn (בקטע Contact info ו-Featured). זה הקישור החיצוני הכי חשוב שיש לך.
4. אפשר לבדוק את הנתונים המובנים בכתובת search.google.com/test/rich-results.
