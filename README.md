# CoinStats API Hackathon starter

[![Built with CoinStats API](https://img.shields.io/badge/Built%20with-CoinStats%20API-ff6a3d)](https://coinstats.app/api-docs/)

Generic starter only: an API client, a connection check and tests. No project features yet.

## Setup

Needs Node 22.9 or newer.

1. `npm install`
2. Copy `.env.example` to `.env`: `cp .env.example .env` (Windows Command Prompt: `copy .env.example .env`)
3. Sign in to https://openapi.coinstats.app with your own CoinStats account, create an API key and paste it into `.env`
4. `npm run check` prints five coins, your plan and your remaining credits, and warns if the key is on the Free plan

Other commands: `npm test`, `npm run typecheck`.

`.kiro/settings/mcp.json` points Kiro at the CoinStats MCP server, which signs in through the browser.

## Hackathon checklist

All deadlines are 23:59 UTC (05:29 IST the next day).

- [x] Register (done Dec 23, 2026)
- [ ] CoinStats support confirms the update to my hackathon account
- [ ] After that: create an API key, signed in with my hackathon account
- [ ] From Jan 19: create the public GitHub repo and start building
- [ ] Use the key from my hackathon account, since API calls are verified against it
- [ ] By Feb 15: submit the public repo, the README badge and a demo video of 3 minutes or less
