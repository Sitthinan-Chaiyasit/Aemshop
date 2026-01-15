import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseKey)
```

5. **กด Save** (Ctrl + S)

## โครงสร้างไฟล์ที่ถูกต้อง:
```
frontend/
├── .env.local           ← ไฟล์ที่สร้างไปแล้ว
├── lib/                 ← โฟลเดอร์ใหม่
│   └── supabase.js      ← ไฟล์ที่กำลังจะสร้าง
├── pages/
│   ├── index.js
│   └── _app.js
├── package.json
└── node_modules/