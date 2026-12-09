import type { PendaftarRecord, PortalSettings } from '../types/portal';

const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim() || '';
const SUPABASE_ANON_KEY = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim() || '';

export const SUPABASE_TABLE_SQL = `CREATE TABLE IF NOT EXISTS public.psb_pendaftar (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  no_pendaftaran text NOT NULL UNIQUE,
  nama_lengkap text NOT NULL,
  nik varchar(16) NOT NULL,
  tempat_lahir text NOT NULL,
  tanggal_lahir date NOT NULL,
  asal_sekolah text NOT NULL,
  pilihan_kelas text NOT NULL,
  alamat_lengkap text NOT NULL,
  nama_wali text NOT NULL,
  no_wa_wali text NOT NULL,
  created_at timestamptz DEFAULT now() NOT NULL
);

ALTER TABLE public.psb_pendaftar ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Izinkan pendaftaran publik PSB"
  ON public.psb_pendaftar
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Izinkan baca pendaftar untuk panel admin"
  ON public.psb_pendaftar
  FOR SELECT
  TO anon
  USING (true);`;

export const PORTAL_SETTINGS_SQL = `CREATE TABLE IF NOT EXISTS public.portal_settings (
  id text PRIMARY KEY DEFAULT 'main',
  settings jsonb NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL
);

ALTER TABLE public.portal_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Publik dapat membaca pengaturan portal"
  ON public.portal_settings
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Admin dapat memperbarui pengaturan portal"
  ON public.portal_settings
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (id = 'main');

CREATE POLICY "Admin dapat mengubah pengaturan portal"
  ON public.portal_settings
  FOR UPDATE
  TO anon, authenticated
  USING (id = 'main')
  WITH CHECK (id = 'main');

ALTER PUBLICATION supabase_realtime ADD TABLE public.portal_settings;`;

export function isSupabaseConfigured(): boolean {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
}

function getBaseUrl(): string {
  return SUPABASE_URL.replace(/\/+$/, '');
}

export async function insertPendaftarToSupabase(
  record: Omit<PendaftarRecord, 'id' | 'synced_to_supabase'>
): Promise<{ ok: boolean; error?: string }> {
  if (!isSupabaseConfigured()) {
    return { ok: false, error: 'SUPABASE_NOT_CONFIGURED' };
  }

  try {
    const endpoint = `${getBaseUrl()}/rest/v1/psb_pendaftar`;
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        Prefer: 'return=representation',
      },
      body: JSON.stringify({
        no_pendaftaran: record.no_pendaftaran,
        nama_lengkap: record.nama_lengkap,
        nik: record.nik,
        tempat_lahir: record.tempat_lahir,
        tanggal_lahir: record.tanggal_lahir,
        asal_sekolah: record.asal_sekolah,
        pilihan_kelas: record.pilihan_kelas,
        alamat_lengkap: record.alamat_lengkap,
        nama_wali: record.nama_wali,
        no_wa_wali: record.no_wa_wali,
        created_at: record.created_at,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      return { ok: false, error: errText || `HTTP ${response.status}` };
    }

    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Gagal menghubungi Supabase',
    };
  }
}

export async function fetchPendaftarFromSupabase(): Promise<PendaftarRecord[] | null> {
  if (!isSupabaseConfigured()) return null;
  try {
    const endpoint = `${getBaseUrl()}/rest/v1/psb_pendaftar?select=*&order=created_at.desc`;
    const response = await fetch(endpoint, {
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      },
    });
    if (!response.ok) return null;
    const rows = await response.json();
    if (!Array.isArray(rows)) return null;
    return rows.map((row) => ({
      id: String(row.id || row.no_pendaftaran),
      no_pendaftaran: String(row.no_pendaftaran || ''),
      nama_lengkap: String(row.nama_lengkap || ''),
      nik: String(row.nik || ''),
      tempat_lahir: String(row.tempat_lahir || ''),
      tanggal_lahir: String(row.tanggal_lahir || ''),
      asal_sekolah: String(row.asal_sekolah || ''),
      pilihan_kelas: String(row.pilihan_kelas || ''),
      alamat_lengkap: String(row.alamat_lengkap || ''),
      nama_wali: String(row.nama_wali || ''),
      no_wa_wali: String(row.no_wa_wali || ''),
      created_at: String(row.created_at || new Date().toISOString()),
      synced_to_supabase: true,
    }));
  } catch {
    return null;
  }
}

export async function fetchPortalSettingsFromSupabase(): Promise<Partial<PortalSettings> | null> {
  if (!isSupabaseConfigured()) return null;
  try {
    const endpoint = `${getBaseUrl()}/rest/v1/portal_settings?id=eq.main&select=settings`;
    const response = await fetch(endpoint, {
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      },
    });
    if (!response.ok) return null;
    const rows = await response.json();
    if (Array.isArray(rows) && rows[0]?.settings) {
      return rows[0].settings as Partial<PortalSettings>;
    }
    return null;
  } catch {
    return null;
  }
}

export async function savePortalSettingsToSupabase(
  settings: PortalSettings
): Promise<{ ok: boolean; error?: string }> {
  if (!isSupabaseConfigured()) {
    return { ok: false, error: 'SUPABASE_NOT_CONFIGURED' };
  }

  try {
    const endpoint = `${getBaseUrl()}/rest/v1/portal_settings`;
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        Prefer: 'resolution=merge-duplicates,return=representation',
      },
      body: JSON.stringify({
        id: 'main',
        settings,
        updated_at: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      return { ok: false, error: errText || `HTTP ${response.status}` };
    }
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Gagal menyimpan pengaturan ke Supabase',
    };
  }
}

export function subscribePortalSettingsRealtime(
  onUpdate: (settings: Partial<PortalSettings>) => void
): () => void {
  if (!isSupabaseConfigured()) return () => {};

  let closed = false;
  let ws: WebSocket | null = null;
  let heartbeatTimer: ReturnType<typeof setInterval> | null = null;
  let pollTimer: ReturnType<typeof setInterval> | null = null;

  try {
    const wsUrl =
      getBaseUrl().replace(/^https:/, 'wss:').replace(/^http:/, 'ws:') +
      `/realtime/v1/websocket?apikey=${encodeURIComponent(SUPABASE_ANON_KEY)}&vsn=1.0.0`;

    ws = new WebSocket(wsUrl);

    ws.onopen = () => {
      if (closed || !ws) return;
      ws.send(
        JSON.stringify({
          topic: 'realtime:public:portal_settings',
          event: 'phx_join',
          payload: {
            config: {
              broadcast: { self: false },
              presence: { key: '' },
              postgres_changes: [
                { event: '*', schema: 'public', table: 'portal_settings', filter: 'id=eq.main' },
              ],
            },
          },
          ref: '1',
        })
      );

      heartbeatTimer = setInterval(() => {
        if (ws && ws.readyState === WebSocket.OPEN) {
          ws.send(
            JSON.stringify({
              topic: 'phoenix',
              event: 'heartbeat',
              payload: {},
              ref: String(Date.now()),
            })
          );
        }
      }, 25000);
    };

    ws.onmessage = (event) => {
      try {
        const msg = JSON.parse(event.data);
        const record = msg?.payload?.data?.record || msg?.payload?.record;
        if (record?.settings && typeof record.settings === 'object') {
          onUpdate(record.settings as Partial<PortalSettings>);
        }
      } catch {
        // Abaikan pesan heartbeat / sistem
      }
    };
  } catch {
    // Fallback polling di bawah tetap berjalan
  }

  // Fallback polling ringan agar tetap sinkron bila jaringan memblokir WebSocket
  pollTimer = setInterval(async () => {
    if (closed) return;
    const latest = await fetchPortalSettingsFromSupabase();
    if (latest) onUpdate(latest);
  }, 20000);

  return () => {
    closed = true;
    if (heartbeatTimer) clearInterval(heartbeatTimer);
    if (pollTimer) clearInterval(pollTimer);
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.close();
    }
  };
}
