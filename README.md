# Charla

    npm install
    cp .env.example .env   # add your OpenAI API key
    npm run dev            # http://localhost:5173

Production: `npm run build && npm start`, then open http://localhost:3000.
If public, set APP_PASSWORD (over HTTPS) and a budget in your OpenAI account.

- `server/`          Express API and the tutor prompt (tutor.js)
- `src/components/`  UI pieces
- `src/hooks/`       chat state and saved history
- `src/lib/`         API client and the list of modes
