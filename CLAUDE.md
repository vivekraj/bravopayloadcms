# Claude Code Instructions

## Context7 for Payload CMS

Always use Context7 when I need code generation for Payload CMS, setup or configuration steps, or library/API documentation. This means you should automatically use the Context7 MCP tools to resolve library ID and get library docs without me having to explicitly ask.

**Workflow:**
1. Use `mcp__context7__resolve-library-id` with `libraryName: "payloadcms"`
2. Use `mcp__context7__get-library-docs` with the resolved library ID (typically `/payloadcms/payload`)
3. Apply the documentation to generate accurate, up-to-date code and configurations
