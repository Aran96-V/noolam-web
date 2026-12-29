# Why "localhost:5173 failed to load"
localhost:5173 only exists WHILE the Vite dev server is running. Opening the link on its own shows that error.

## Fix (3 steps)
1. Install Node.js LTS (https://nodejs.org) if you haven't.
2. In VS Code: Terminal > New Terminal, then run:
       npm install
       npm run dev
   (or just double-click START-HERE.bat)
3. Leave the terminal open. Your browser opens http://127.0.0.1:5173 automatically.

If you only want to look at it, double-click `standalone/index.html` - no server needed.

If the port is busy, Vite prints the real address (e.g. 5174) - use that one.
