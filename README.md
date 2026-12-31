# AI Chatbot

A clean, modern AI chatbot built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**. It connects to the OpenAI API and displays formatted answers with Markdown and copyable code blocks.

## Features

- Modern dark glass-style chat UI
- Welcome screen with quick starter prompts
- Markdown support (headings, lists, links, blockquotes, and inline code)
- Code blocks with language labels, horizontal scrolling, and a **Copy** button
- Typing indicator while waiting for a reply
- Smooth auto-scroll to the latest message
- **New chat** button to clear the conversation
- Auto-resizing message box (`Enter` to send, `Shift + Enter` for a new line)

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Add your OpenAI API key**

   Create a `.env` file in the `bot/` folder and add:

   ```env
   VITE_API_KEY=your_openai_api_key_here
   ```

   > Note: Never share or commit your `.env` file. It is already listed in `.gitignore`.

3. **Start the app**

   ```bash
   npm run dev
   ```

   The app will open automatically at `http://localhost:3000`.

## Project Structure

```text
src/
├── components/
│   ├── ChatComponent.tsx      # Main chat UI (header, messages, input)
│   └── MarkdownComponent.tsx  # Markdown & copyable code block styles
├── hooks/
│   ├── useChatbot.ts          # Sends messages to OpenAI and tracks state
│   └── useChatScroll.ts       # Smoothly scrolls to the newest message
├── App.tsx                    # Page layout and background styling
└── index.css                  # Fonts, scrollbars, and animations
```

## Available Scripts

- `npm run dev` — Start the development server
- `npm run build` — Type-check and build for production
- `npm run preview` — Preview the production build
- `npm run lint` — Run ESLint

## Good to Know

This app calls the OpenAI API directly from the browser for learning and local use. If you plan to deploy it publicly, move the API call to a backend server so your API key stays private.
