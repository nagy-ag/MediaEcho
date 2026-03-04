Environment variables are stored in the .env.local file. Cloud deployment variables are stored in the Vercel and Railway dashboards.

A. Vercel (Frontend Hosting)
    Vercel only builds the Next.js app. It doesn't run Python. It only needs to know how to find Convex.
    Go to Vercel Dashboard > Project > Settings > Environment Variables.
    Add:
    CONVEX_DEPLOYMENT
    NEXT_PUBLIC_CONVEX_URL

B. Railway (Python Worker Hosting)
    Railway runs the heavy AI. It needs everything except the internal deployment key.
    Go to Railway Dashboard > Service > Variables.
    Add:
    NEXT_PUBLIC_CONVEX_URL (So it knows where to push data)
    GOOGLE_API_KEY
    OPENAI_API_KEY
    APIFY_API_TOKEN