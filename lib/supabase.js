import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL
const supabaseKey = process.env.REACT_APP_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseKey)
```

5. **Press Save** (Ctrl + S)

## Correct File Structure:
```
frontend/
├── .env.local           ← File already created
├── lib/                 ← New folder
│   └── supabase.js      ← File being created
├── pages/
│   ├── index.js
│   └── _app.js
├── package.json
└── node_modules/