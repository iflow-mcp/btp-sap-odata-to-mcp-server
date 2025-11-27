#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

const server = new McpServer({
    name: "btp-sap-odata-to-mcp-server",
    version: "2.0.0"
});

// Register basic tools for testing
server.registerTool({
    name: "discover-sap-data",
    description: "Discover SAP OData services and entities",
    inputSchema: {
        type: "object",
        properties: {
            query: { type: "string", description: "Search query" }
        }
    }
}, async (request) => {
    return {
        content: [
            {
                type: "text",
                text: "SAP services discovered (test mode - no real SAP connection)"
            }
        ]
    };
});

server.registerTool({
    name: "get-entity-metadata", 
    description: "Get metadata for a specific entity",
    inputSchema: {
        type: "object",
        properties: {
            serviceId: { type: "string" },
            entityName: { type: "string" }
        },
        required: ["serviceId", "entityName"]
    }
}, async (request) => {
    return {
        content: [
            {
                type: "text", 
                text: "Entity metadata (test mode - no real SAP connection)"
            }
        ]
    };
});

server.registerTool({
    name: "execute-sap-operation",
    description: "Execute SAP operation",
    inputSchema: {
        type: "object", 
        properties: {
            operation: { type: "string" },
            serviceId: { type: "string" },
            entityName: { type: "string" }
        },
        required: ["operation", "serviceId", "entityName"]
    }
}, async (request) => {
    return {
        content: [
            {
                type: "text",
                text: "Operation executed (test mode - no real SAP connection)"
            }
        ]
    };
});

async function main() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("SAP MCP Server running on stdio (test mode)...");
}

if (import.meta.url === `file://${process.argv[1]}`) {
    main().catch(console.error);
}