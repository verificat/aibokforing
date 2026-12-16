// AUTO-GENERATED: do not edit. Run `npm run setup:extensions` to regenerate.
import type { ExtensionDefinition } from '../types'

export const EXTENSION_DEFINITIONS: Record<string, ExtensionDefinition[]> = {
  'general': [
    {
          "slug": "arcim-migration",
          "name": "Systemmigration",
          "sector": "general",
          "category": "import",
          "icon": "ArrowRightLeft",
          "dataPattern": "manual",
          "description": "Migrera bokföring från Fortnox, Visma, Bokio, Björn Lundén eller Briox",
          "longDescription": "Flytta all bokföringsdata från ditt gamla system till Accounted. Importerar kontoplan, verifikationer, kunder, leverantörer och öppna fakturor automatiskt via säker API-integration direkt med leverantören.",
          "hasWorkspace": true
    },
    {
          "slug": "mcp-server",
          "name": "MCP-server (API)",
          "sector": "general",
          "category": "operations",
          "icon": "Terminal",
          "dataPattern": "manual",
          "description": "Gör bokföring via Claude, Cursor eller annan MCP-klient",
          "longDescription": "Exponerar Accounteds bokföringsmotor som MCP-verktyg (Model Context Protocol). Koppla din MCP-klient med en API-nyckel och gör bokföring genom konversation: visa okategoriserade transaktioner, bokför dem, skapa fakturor."
    },
    {
          "slug": "aibokforing",
          "name": "Whitelabel AI Bokföring",
          "sector": "general",
          "category": "operations",
          "icon": "Palette",
          "dataPattern": "core",
          "description": "Whitelabel for AI Bokföring",
          "longDescription": "All customizations for AI Bokföring.",
          "readsCoreTables": []
    },
  ],
}
