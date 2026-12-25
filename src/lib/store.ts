import { create } from "zustand";
import { persist } from "zustand/middleware";

export type HairProfile = {
  type: string;
  curl: string;
  porosity: string;
  density: string;
  thickness: string;
  scalp: string;
  fiber: string;
  naturalColor: string;
  treatments: string[];
  needs: string[];
  silicones: string;
  sulfates: string;
  vegan: boolean;
  notes: string;
  updatedAt: string;
};

export type Product = {
  id: string;
  name: string;
  brand: string;
  category: string;
  ingredients: string;
  rating: number;
  notes: string;
  photo: string;
  createdAt: string;
};

export type Routine = {
  id: string;
  name: string;
  kind: string;
  steps: string[];
  days: number[];
  time: string;
  notes: string;
  active: boolean;
};

export type JournalEntry = {
  id: string;
  date: string;
  note: string;
  routineChange: string;
  treatment: string;
  photo: string;
};

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
  at: string;
};

export type LicenseInfo = {
  deviceId: string;
  publicKeyPem: string;
  key: string;
  cliente: string;
  edicion: string;
  caduca: string | null;
  activatedAt: string;
};

type State = {
  hydrated: boolean;
  name: string;
  avatar: string;
  profile: HairProfile | null;
  products: Product[];
  routines: Routine[];
  journal: JournalEntry[];
  chats: ChatMessage[];
  favoriteLooks: string[];
  favoriteArticles: string[];
  quizScores: Record<string, { score: number; total: number; at: string }>;
  settings: { notifications: boolean };
  dismissedReminders: Record<string, string>;
  aiUse: { day: string; count: number };
  license: LicenseInfo;
  markHydrated: () => void;
  setName: (name: string) => void;
  setAvatar: (avatar: string) => void;
  setProfile: (profile: HairProfile) => void;
  saveProduct: (product: Product) => void;
  removeProduct: (id: string) => void;
  saveRoutine: (routine: Routine) => void;
  removeRoutine: (id: string) => void;
  saveJournal: (entry: JournalEntry) => void;
  removeJournal: (id: string) => void;
  addChat: (message: ChatMessage) => void;
  clearChat: () => void;
  toggleLook: (id: string) => void;
  toggleArticle: (id: string) => void;
  setQuiz: (slug: string, score: number, total: number) => void;
  setNotifications: (on: boolean) => void;
  dismissReminder: (id: string, day: string) => void;
  setDeviceId: (deviceId: string) => void;
  setPublicKey: (publicKeyPem: string) => void;
  setLicense: (info: Pick<LicenseInfo, "key" | "cliente" | "edicion" | "caduca" | "activatedAt">) => void;
  clearLicense: () => void;
  canAskAi: () => { ok: boolean; reason?: string };
  markAiUse: () => void;
};

const emptyLicense = (): LicenseInfo => ({
  deviceId: "",
  publicKeyPem: "",
  key: "",
  cliente: "",
  edicion: "",
  caduca: null,
  activatedAt: "",
});

export const PRODUCT_CATEGORIES = [
  "Champús",
  "Acondicionadores",
  "Mascarillas",
  "Leave-in",
  "Cremas de peinado",
  "Aceites",
  "Sérums",
  "Protectores térmicos",
  "Tintes",
  "Otros tratamientos",
] as const;

export const ROUTINE_KINDS = [
  { id: "lavado", label: "Lavado" },
  { id: "hidratacion", label: "Hidratación" },
  { id: "nutricion", label: "Nutrición" },
  { id: "acondicionamiento", label: "Acondicionamiento" },
  { id: "definicion", label: "Definición" },
  { id: "color", label: "Mantenimiento del color" },
  { id: "termica", label: "Protección térmica" },
  { id: "nocturno", label: "Cuidado nocturno" },
] as const;

const DAY = () => new Date().toISOString().slice(0, 10);

export function licenseIsActive(license: LicenseInfo): boolean {
  if (!license.activatedAt || !license.key) return false;
  if (license.caduca && license.caduca < DAY()) return false;
  return true;
}

export const useHair = create<State>()(
  persist(
    (set, get) => ({
      hydrated: false,
      name: "",
      avatar: "",
      profile: null,
      products: [],
      routines: [],
      journal: [],
      chats: [],
      favoriteLooks: [],
      favoriteArticles: [],
      quizScores: {},
      settings: { notifications: false },
      dismissedReminders: {},
      aiUse: { day: "", count: 0 },
      license: emptyLicense(),
      markHydrated: () => set({ hydrated: true }),
      setName: (name) => set({ name: name.slice(0, 48) }),
      setAvatar: (avatar) => set({ avatar }),
      setProfile: (profile) => set({ profile }),
      saveProduct: (product) =>
        set((s) => ({
          products: s.products.some((p) => p.id === product.id)
            ? s.products.map((p) => (p.id === product.id ? product : p))
            : [product, ...s.products].slice(0, 60),
        })),
      removeProduct: (id) => set((s) => ({ products: s.products.filter((p) => p.id !== id) })),
      saveRoutine: (routine) =>
        set((s) => ({
          routines: s.routines.some((r) => r.id === routine.id)
            ? s.routines.map((r) => (r.id === routine.id ? routine : r))
            : [routine, ...s.routines].slice(0, 40),
        })),
      removeRoutine: (id) => set((s) => ({ routines: s.routines.filter((r) => r.id !== id) })),
      saveJournal: (entry) =>
        set((s) => ({
          journal: s.journal.some((j) => j.id === entry.id)
            ? s.journal.map((j) => (j.id === entry.id ? entry : j))
            : [entry, ...s.journal].slice(0, 30),
        })),
      removeJournal: (id) => set((s) => ({ journal: s.journal.filter((j) => j.id !== id) })),
      addChat: (message) => set((s) => ({ chats: [...s.chats, message].slice(-80) })),
      clearChat: () => set({ chats: [] }),
      toggleLook: (id) =>
        set((s) => ({
          favoriteLooks: s.favoriteLooks.includes(id)
            ? s.favoriteLooks.filter((x) => x !== id)
            : [...s.favoriteLooks, id],
        })),
      toggleArticle: (id) =>
        set((s) => ({
          favoriteArticles: s.favoriteArticles.includes(id)
            ? s.favoriteArticles.filter((x) => x !== id)
            : [...s.favoriteArticles, id],
        })),
      setQuiz: (slug, score, total) =>
        set((s) => ({
          quizScores: { ...s.quizScores, [slug]: { score, total, at: new Date().toISOString() } },
        })),
      setNotifications: (on) => set((s) => ({ settings: { ...s.settings, notifications: on } })),
      dismissReminder: (id, day) =>
        set((s) => ({ dismissedReminders: { ...s.dismissedReminders, [id]: day } })),
      setDeviceId: (deviceId) => set((s) => ({ license: { ...s.license, deviceId } })),
      setPublicKey: (publicKeyPem) => set((s) => ({ license: { ...s.license, publicKeyPem } })),
      setLicense: (info) => set((s) => ({ license: { ...s.license, ...info } })),
      clearLicense: () =>
        set((s) => ({
          license: { ...emptyLicense(), deviceId: s.license.deviceId, publicKeyPem: s.license.publicKeyPem },
        })),
      canAskAi: () => {
        const { aiUse, license } = get();
        const day = DAY();
        const count = aiUse.day === day ? aiUse.count : 0;
        const cap = licenseIsActive(license) ? 40 : 8;
        if (count >= cap) {
          return {
            ok: false,
            reason: licenseIsActive(license)
              ? "Has llegado al límite de consultas de hoy. Mañana se reinicia."
              : "Sin licencia activa hay 8 consultas al día. Actívala en Mi perfil con una clave HA-.",
          };
        }
        return { ok: true };
      },
      markAiUse: () =>
        set((s) => {
          const day = DAY();
          const count = s.aiUse.day === day ? s.aiUse.count + 1 : 1;
          return { aiUse: { day, count } };
        }),
    }),
    {
      name: "hair-assistant-v1",
      skipHydration: true,
      partialize: (s) => ({
        name: s.name,
        avatar: s.avatar,
        profile: s.profile,
        products: s.products,
        routines: s.routines,
        journal: s.journal,
        chats: s.chats,
        favoriteLooks: s.favoriteLooks,
        favoriteArticles: s.favoriteArticles,
        quizScores: s.quizScores,
        settings: s.settings,
        dismissedReminders: s.dismissedReminders,
        aiUse: s.aiUse,
        license: s.license,
      }),
      onRehydrateStorage: () => (state) => {
        state?.markHydrated();
      },
    },
  ),
);

export function profileBrief(name: string, profile: HairProfile | null): string {
  if (!profile?.type) return name ? `Nombre: ${name}. Ficha capilar sin completar.` : "Sin ficha capilar.";
  return [
    name ? `Nombre: ${name}` : "",
    `Tipo: ${profile.type}`,
    profile.curl ? `Patrón: ${profile.curl}` : "",
    `Porosidad: ${profile.porosity}`,
    `Densidad: ${profile.density}`,
    `Grosor: ${profile.thickness}`,
    `Cuero cabelludo: ${profile.scalp}`,
    `Fibra: ${profile.fiber}`,
    `Color natural: ${profile.naturalColor}`,
    profile.treatments.length ? `Tratamientos: ${profile.treatments.join(", ")}` : "",
    profile.needs.length ? `Necesidades: ${profile.needs.join(", ")}` : "",
    `Siliconas: ${profile.silicones}. Sulfatos: ${profile.sulfates}. Vegano: ${profile.vegan ? "sí" : "no"}`,
    profile.notes ? `Notas: ${profile.notes}` : "",
  ]
    .filter(Boolean)
    .join(". ");
}

export function newId(): string {
  return crypto.randomUUID();
}
