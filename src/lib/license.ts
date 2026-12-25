// Formato idéntico al Generador de Claves Photo & Shop (Ed25519 + Crockford).
// Prefijo HA-, contexto HALIC1. La clave privada no sale del generador.

const ALPHA = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
export const LICENSE_PREFIX = "HA";
export const LICENSE_CTX = "HALIC1";
const EPOCH = Date.UTC(2024, 0, 1);
const EDITIONS: Record<number, string> = {
  1: "Tienda",
  2: "Pro",
  3: "Prueba",
  4: "Estudiante",
  5: "Despacho",
  6: "Web",
};

export type LicenseOk = {
  ok: true;
  cliente: string;
  edicion: string;
  caduca: string | null;
  emitida: string;
  deviceId: string;
};

export type LicenseResult = LicenseOk | { ok: false; error: string };

function b32enc(buf: Uint8Array): string {
  let bits = 0;
  let val = 0;
  let out = "";
  for (const b of buf) {
    val = (val << 8) | b;
    bits += 8;
    while (bits >= 5) {
      out += ALPHA[(val >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) out += ALPHA[(val << (5 - bits)) & 31];
  return out;
}

function b32dec(str: string): Uint8Array {
  const s = String(str)
    .toUpperCase()
    .replace(/[O]/g, "0")
    .replace(/[IL]/g, "1")
    .replace(/[^0-9A-Z]/g, "");
  let bits = 0;
  let val = 0;
  const out: number[] = [];
  for (const ch of s) {
    const v = ALPHA.indexOf(ch);
    if (v < 0) throw new Error("La clave tiene un carácter no válido.");
    val = ((val << 5) | v) & 0xffffff;
    bits += 5;
    if (bits >= 8) {
      out.push((val >>> (bits - 8)) & 255);
      bits -= 8;
    }
  }
  return Uint8Array.from(out);
}

function group(s: string, n: number): string {
  return s.match(new RegExp(`.{1,${n}}`, "g"))?.join("-") ?? s;
}

export function formatDeviceId(raw: Uint8Array): string {
  return group(b32enc(raw), 4);
}

export async function createDeviceId(): Promise<string> {
  const h8 = new Uint8Array(8);
  crypto.getRandomValues(h8);
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", h8));
  const raw = new Uint8Array(10);
  raw.set(h8, 0);
  raw.set(digest.subarray(0, 2), 8);
  return formatDeviceId(raw);
}

function dateOf(n: number): string {
  return new Date(EPOCH + n * 86400000).toISOString().slice(0, 10);
}

function bufferOf(view: Uint8Array): ArrayBuffer {
  const copy = new ArrayBuffer(view.byteLength);
  new Uint8Array(copy).set(view);
  return copy;
}

function pemToDer(pem: string): Uint8Array {
  const body = pem
    .replace(/-----BEGIN PUBLIC KEY-----/g, "")
    .replace(/-----END PUBLIC KEY-----/g, "")
    .replace(/\s+/g, "");
  if (!body) throw new Error("La clave pública está vacía.");
  const bin = atob(body);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

export async function publicKeyImports(pem: string): Promise<boolean> {
  try {
    await crypto.subtle.importKey("spki", bufferOf(pemToDer(pem)), { name: "Ed25519" }, false, ["verify"]);
    return true;
  } catch {
    return false;
  }
}

export async function verifyHairLicense(
  token: string,
  publicPem: string,
  deviceId: string,
): Promise<LicenseResult> {
  try {
    if (!publicPem.trim()) {
      return {
        ok: false,
        error:
          "Falta la clave pública. En el Generador de Claves 1.3.0 abre Ajustes, elige hAIr Assistant y exporta el .pem. Pégalo aquí una vez.",
      };
    }
    const t = token.trim();
    const m = /^HA[-\s]*/i.exec(t);
    if (!m) return { ok: false, error: "La clave de hAIr Assistant empieza por HA-." };
    const all = b32dec(t.slice(m[0].length));
    if (all.length < 17 + 1 + 64) return { ok: false, error: "La clave está incompleta." };
    const payload = all.subarray(0, all.length - 64);
    const sig = all.subarray(all.length - 64);
    const nameLen = payload[16] ?? 0;
    if (payload[0] !== 1 || payload.length !== 17 + nameLen) {
      return { ok: false, error: "La clave está incompleta o tiene caracteres de más." };
    }
    const key = await crypto.subtle.importKey(
      "spki",
      bufferOf(pemToDer(publicPem)),
      { name: "Ed25519" },
      false,
      ["verify"],
    );
    const ctx = new TextEncoder().encode(LICENSE_CTX);
    const message = new Uint8Array(ctx.length + payload.length);
    message.set(ctx, 0);
    message.set(payload, ctx.length);
    const firma = await crypto.subtle.verify({ name: "Ed25519" }, key, bufferOf(sig), bufferOf(message));
    if (!firma) {
      return {
        ok: false,
        error: "La firma no coincide. Revisa que el .pem sea el de hAIr Assistant y que la clave no esté cortada.",
      };
    }
    const idBytes = payload.subarray(1, 11);
    const id = formatDeviceId(idBytes);
    const edicion = EDITIONS[payload[11] ?? 0] ?? "?";
    const emitida = dateOf((payload[12]! << 8) | payload[13]!);
    const cadRaw = (payload[14]! << 8) | payload[15]!;
    const caduca = cadRaw ? dateOf(cadRaw) : null;
    const cliente = new TextDecoder().decode(payload.subarray(17, 17 + nameLen));
    const today = new Date().toISOString().slice(0, 10);
    if (caduca && caduca < today) return { ok: false, error: `Esta clave caducó el ${caduca}.` };
    const norm = (value: string) => value.toUpperCase().replace(/[^0-9A-Z]/g, "");
    if (!deviceId) return { ok: false, error: "Espera un segundo: todavía se está creando el ID de este dispositivo." };
    if (norm(id) !== norm(deviceId)) {
      return {
        ok: false,
        error: `Esta clave pertenece al dispositivo ${id}, no a este (${deviceId}). Genera una con el ID de esta pantalla.`,
      };
    }
    return { ok: true, cliente, edicion, caduca, emitida, deviceId: id };
  } catch (error) {
    const message = error instanceof Error ? error.message : "No se pudo comprobar la clave.";
    return { ok: false, error: message };
  }
}
