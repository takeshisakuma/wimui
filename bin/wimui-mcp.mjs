#!/usr/bin/env node
// `wimui-mcp`: 入っている版の wimui の文書を引く MCP サーバー（stdio）。中身は docs-server.mjs
import { startStdioServer } from "./docs-server.mjs";

startStdioServer();
