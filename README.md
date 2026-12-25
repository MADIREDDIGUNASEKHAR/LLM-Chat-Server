# LLM Chat Server

A small Express API that sends a chat message to a large language model through [OpenRouter](https://openrouter.ai) and returns the reply. It uses Llama 3.1 8B by default, and you can switch models with one environment variable.

**Stack:** Node.js · Express 5 · OpenRouter

## Setup

You need Node.js 20 or later and an [OpenRouter API key](https://openrouter.ai/keys).

```bash
git clone https://github.com/MADIREDDIGUNASEKHAR/LLM-Chat-Server.git
cd LLM-Chat-Server
npm install
cp .env.example .env      # then set OPENROUTER_API_KEY
npm start
```

The server runs at http://localhost:3000.

## API

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/` | Check that the server is running |
| `POST` | `/chat` | Send a message and get the model's reply |

```bash
curl -X POST http://localhost:3000/chat \
  -H "Content-Type: application/json" \
  -d '{"chat": "Explain REST in one sentence"}'
```

A successful reply has this shape:

```json
{ "response": "..." }
```

| Status | Meaning |
| --- | --- |
| `400` | `chat` is missing or empty |
| `502` | OpenRouter returned an error or no reply |
| `500` | Unexpected server error |

## Configuration

| Variable | Default | Purpose |
| --- | --- | --- |
| `OPENROUTER_API_KEY` | (required) | OpenRouter API key |
| `MODEL` | `meta-llama/llama-3.1-8b-instruct` | Any OpenRouter model ID |
| `PORT` | `3000` | Server port |

## Limitations

- Each request is independent, so the model doesn't remember earlier messages.
- There is no authentication or rate limiting. Add both before deploying it publicly.
