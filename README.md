# Chatbot Support UI

## Overview

A lightweight React chatbot widget built with Vite using plain JSX and CSS for simplicity. It demonstrates a reusable chatbot component with React Context for state management, context‑based configuration, message grouping, and a basic mock backend.

## Important Packages

- **react** & **react-dom** – Core UI library.
- **@vitejs/plugin-react** – Vite plugin for fast refresh and JSX support.
- **@trivago/prettier-plugin-sort-imports** – Keeps imports ordered (CSS imports at the end).
- **@testing-library/react**, **@testing-library/jest-dom**, **@testing-library/user-event** – Utilities for component testing.
- **vitest** – Test runner (runs in a jsdom environment).
- **eslint** & **eslint-plugin-react-hooks** – Linting and hook rules.
- **prettier** – Code formatting.

## Running the Application

```bash
# Install dependencies (once)
npm install

# Start the development server
npm run dev
```

Open `http://localhost:5173` in your browser to see the chatbot widget.

## Building for Production

```bash
npm run build
```

The production files are emitted to the `dist/` folder.

## Testing

### Run all tests

```bash
npm test
```

Vitest will execute every `*.test.{js,jsx}` file in the `src/` directory.

### Run a single test file

```bash
# Replace <path> with the relative path to the test file
vitest run src/ChatBot/ChatbotBody/ChatbotBody.test.jsx
```

You can also use the `--watch` flag to watch a specific file:

```bash
vitest watch src/ChatBot/ChatbotHeader/ChatbotHeader.test.jsx
```

## Project Structure

- `src/ChatBot/` – Main widget components (Header, Body, Footer, etc.).
- `src/context/ChatbotContext.jsx` – Context for title and logo.
- `src/hooks/useChatbot.js` – Hook handling message state and API calls.
- `src/utils/` – Helper utilities like `groupUserMessages` and `detectKeywords`.
- `src/services/chatbotApi.js` – Mock API that selects a reply based on keywords.

---

Feel free to explore the code, add new features, or adjust the styling. Happy coding!
