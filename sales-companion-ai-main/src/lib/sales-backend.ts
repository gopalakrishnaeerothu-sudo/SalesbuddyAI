import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import {
  ACTIVITIES,
  CALL_TRANSCRIPT,
  CLIENTS,
  KPIS,
  REVENUE_MONTHS,
  SUGGESTED_REPLIES,
  STAGES,
  type Client,
  type PipelineStage,
} from "@/lib/mock-data";

type SalesDatabase = {
  version: 1;
  clients: Client[];
  updatedAt: string;
};

export const initialSalesData = {
  clients: CLIENTS,
  kpis: KPIS,
  activities: ACTIVITIES,
  revenueMonths: REVENUE_MONTHS,
  callTranscript: CALL_TRANSCRIPT,
  suggestedReplies: SUGGESTED_REPLIES,
  stages: STAGES,
  databaseProvider: "local" as const,
  databaseUpdatedAt: "",
};

const colors = ["#3b82f6", "#8b5cf6", "#06b6d4", "#10b981", "#f59e0b", "#ef4444", "#ec4899"];

const clientInputSchema = z.object({
  name: z.string().min(1),
  company: z.string().min(1),
  email: z.string().email(),
  phone: z.string().min(1),
  industry: z.string().min(1),
  value: z.number().nonnegative(),
  stage: z.enum(STAGES as [PipelineStage, ...PipelineStage[]]).default("New Lead"),
  owner: z.string().min(1).default("Ravi K."),
  priority: z.enum(["High", "Medium", "Low"]).default("Medium"),
  source: z.string().min(1).default("App"),
});

export type ClientInput = z.input<typeof clientInputSchema>;

type SupabaseClientRow = {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  industry: string;
  value: number;
  stage: PipelineStage;
  owner: string;
  priority: "High" | "Medium" | "Low";
  source: string;
  last_contact: string;
  avatar_color: string;
  created_at?: string;
  updated_at?: string;
};

type SupabaseConfig = {
  url: string;
  key: string;
};

function getSupabaseConfig(): SupabaseConfig | undefined {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.SUPABASE_ANON_KEY;

  if (!url || !key) return undefined;
  if (url.includes("your-") || key.includes("your-")) return undefined;
  if (!/^https:\/\/.+\.supabase\.co$/.test(url)) return undefined;
  return { url: url.replace(/\/$/, ""), key };
}

function toClient(row: SupabaseClientRow): Client {
  return {
    id: row.id,
    name: row.name,
    company: row.company,
    email: row.email,
    phone: row.phone,
    industry: row.industry,
    value: row.value,
    stage: row.stage,
    owner: row.owner,
    priority: row.priority,
    source: row.source,
    lastContact: row.last_contact,
    avatarColor: row.avatar_color,
  };
}

function toSupabaseRow(client: Client): SupabaseClientRow {
  return {
    id: client.id,
    name: client.name,
    company: client.company,
    email: client.email,
    phone: client.phone,
    industry: client.industry,
    value: client.value,
    stage: client.stage,
    owner: client.owner,
    priority: client.priority,
    source: client.source,
    last_contact: client.lastContact,
    avatar_color: client.avatarColor,
  };
}

function getSupabaseHeaders(config: SupabaseConfig) {
  return {
    apikey: config.key,
    authorization: `Bearer ${config.key}`,
    "content-type": "application/json",
  };
}

async function fetchSupabaseClients(config: SupabaseConfig): Promise<Client[]> {
  const response = await fetch(`${config.url}/rest/v1/clients?select=*&order=created_at.desc`, {
    headers: getSupabaseHeaders(config),
  });

  if (!response.ok) {
    throw new Error(`Supabase clients read failed: ${response.status} ${await response.text()}`);
  }

  const rows = (await response.json()) as SupabaseClientRow[];
  return rows.map(toClient);
}

async function seedSupabaseClients(config: SupabaseConfig) {
  const response = await fetch(`${config.url}/rest/v1/clients`, {
    method: "POST",
    headers: {
      ...getSupabaseHeaders(config),
      prefer: "resolution=merge-duplicates",
    },
    body: JSON.stringify(CLIENTS.map(toSupabaseRow)),
  });

  if (!response.ok) {
    throw new Error(`Supabase seed failed: ${response.status} ${await response.text()}`);
  }
}

async function createSupabaseClient(config: SupabaseConfig, client: Client): Promise<Client> {
  const response = await fetch(`${config.url}/rest/v1/clients`, {
    method: "POST",
    headers: {
      ...getSupabaseHeaders(config),
      prefer: "return=representation",
    },
    body: JSON.stringify(toSupabaseRow(client)),
  });

  if (!response.ok) {
    throw new Error(`Supabase client create failed: ${response.status} ${await response.text()}`);
  }

  const rows = (await response.json()) as SupabaseClientRow[];
  return toClient(rows[0] ?? toSupabaseRow(client));
}

async function getClientsFromStorage() {
  const supabaseConfig = getSupabaseConfig();

  if (supabaseConfig) {
    const clients = await fetchSupabaseClients(supabaseConfig);
    if (clients.length > 0) {
      return {
        clients,
        provider: "supabase" as const,
        updatedAt: new Date().toISOString(),
      };
    }

    await seedSupabaseClients(supabaseConfig);
    return {
      clients: await fetchSupabaseClients(supabaseConfig),
      provider: "supabase" as const,
      updatedAt: new Date().toISOString(),
    };
  }

  const database = await ensureDatabase();
  return {
    clients: database.clients,
    provider: "local" as const,
    updatedAt: database.updatedAt,
  };
}

async function getDatabasePath() {
  const path = await import("node:path");
  return path.join(process.cwd(), ".data", "sales-db.json");
}

async function ensureDatabase(): Promise<SalesDatabase> {
  const fs = await import("node:fs/promises");
  const path = await import("node:path");
  const databasePath = await getDatabasePath();

  try {
    const raw = await fs.readFile(databasePath, "utf8");
    const parsed = JSON.parse(raw) as SalesDatabase;
    if (Array.isArray(parsed.clients)) return parsed;
  } catch {
    // A missing or unreadable local database falls back to seeded CRM data.
  }

  const seeded: SalesDatabase = {
    version: 1,
    clients: CLIENTS,
    updatedAt: new Date().toISOString(),
  };
  await fs.mkdir(path.dirname(databasePath), { recursive: true });
  await fs.writeFile(databasePath, JSON.stringify(seeded, null, 2));
  return seeded;
}

async function writeDatabase(database: SalesDatabase) {
  const fs = await import("node:fs/promises");
  const path = await import("node:path");
  const databasePath = await getDatabasePath();

  await fs.mkdir(path.dirname(databasePath), { recursive: true });
  await fs.writeFile(
    databasePath,
    JSON.stringify({ ...database, updatedAt: new Date().toISOString() }, null, 2),
  );
}

export const getSalesSnapshot = createServerFn({ method: "GET" }).handler(async () => {
  const storage = await getClientsFromStorage();

  return {
    ...initialSalesData,
    clients: storage.clients,
    databaseProvider: storage.provider,
    databaseUpdatedAt: storage.updatedAt,
  };
});

export const createClient = createServerFn({ method: "POST" })
  .validator(clientInputSchema)
  .handler(async ({ data }) => {
    const storage = await getClientsFromStorage();
    const nextClient: Client = {
      ...data,
      id: `c${Date.now()}`,
      lastContact: "Just now",
      avatarColor: colors[storage.clients.length % colors.length],
    };

    const supabaseConfig = getSupabaseConfig();
    if (supabaseConfig) {
      return await createSupabaseClient(supabaseConfig, nextClient);
    }

    const database = await ensureDatabase();
    const nextDatabase = {
      ...database,
      clients: [nextClient, ...database.clients],
      updatedAt: new Date().toISOString(),
    };
    await writeDatabase(nextDatabase);
    return nextClient;
  });
