import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { PageTitle } from "@/components/shell";
import { ARTICLES, LOOKS } from "@/lib/content";
import { compressImage } from "@/lib/images";
import { publicKeyImports, verifyHairLicense } from "@/lib/license";
import { licenseIsActive, useHair } from "@/lib/store";

export const Route = createFileRoute("/perfil")({ component: ProfilePage });

function ProfilePage() {
  const name = useHair((s) => s.name);
  const setName = useHair((s) => s.setName);
  const avatar = useHair((s) => s.avatar);
  const setAvatar = useHair((s) => s.setAvatar);
  const profile = useHair((s) => s.profile);
  const products = useHair((s) => s.products);
  const routines = useHair((s) => s.routines);
  const chats = useHair((s) => s.chats);
  const favoriteLooks = useHair((s) => s.favoriteLooks);
  const favoriteArticles = useHair((s) => s.favoriteArticles);
  const quizScores = useHair((s) => s.quizScores);
  const notifications = useHair((s) => s.settings.notifications);
  const setNotifications = useHair((s) => s.setNotifications);
  const license = useHair((s) => s.license);
  const setPublicKey = useHair((s) => s.setPublicKey);
  const setLicense = useHair((s) => s.setLicense);
  const clearLicense = useHair((s) => s.clearLicense);
  const [pem, setPem] = useState(license.publicKeyPem);
  const [key, setKey] = useState(license.key);
  const [notice, setNotice] = useState("");
  const active = licenseIsActive(license);

  async function enableNotifications(on: boolean) {
    if (!on) {
      setNotifications(false);
      return;
    }
    if (typeof Notification === "undefined") {
      toast.error("Este navegador no permite avisos.");
      return;
    }
    const permission = await Notification.requestPermission();
    if (permission !== "granted") {
      toast.error("Has bloqueado los avisos. Puedes cambiarlo en el navegador.");
      setNotifications(false);
      return;
    }
    setNotifications(true);
  }

  async function savePem() {
    const ok = await publicKeyImports(pem);
    if (!ok) {
      toast.error("Ese texto no es una clave pública Ed25519.");
      return;
    }
    setPublicKey(pem.trim());
    toast.success("Clave pública guardada en este dispositivo.");
  }

  async function activate() {
    setNotice("");
    const result = await verifyHairLicense(key, pem.trim() || license.publicKeyPem, license.deviceId);
    if (!result.ok) {
      setNotice(result.error);
      return;
    }
    if (pem.trim()) setPublicKey(pem.trim());
    setLicense({
      key: key.trim(),
      cliente: result.cliente,
      edicion: result.edicion,
      caduca: result.caduca,
      activatedAt: new Date().toISOString(),
    });
    setNotice(`Licencia de ${result.cliente}, edición ${result.edicion}.`);
  }

  async function copyId() {
    try {
      await navigator.clipboard.writeText(license.deviceId);
      toast.success("ID copiado.");
    } catch {
      toast.error("No se pudo copiar. Selecciónalo a mano.");
    }
  }

  return (
    <div className="space-y-4">
      <PageTitle title="Mi perfil" kicker={active ? `Licencia ${license.edicion}` : "Sin licencia activa"} />
      <section className="card px-4 py-4">
        <div className="flex items-center gap-4">
          {avatar ? (
            <img src={avatar} alt="" className="h-20 w-20 rounded-full object-cover" />
          ) : (
            <div className="grid h-20 w-20 place-items-center rounded-full bg-blush text-deep">hA</div>
          )}
          <label className="field flex-1">
            <span>Nombre</span>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Cómo quieres que te salude" />
          </label>
        </div>
        <label className="field mt-3">
          <span>Foto de perfil</span>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              void compressImage(file, 480, 0.7).then(setAvatar).catch(() => toast.error("No se pudo usar esa foto."));
            }}
          />
        </label>
      </section>

      <section className="card px-4 py-4">
        <h2 className="text-3xl">Ficha capilar</h2>
        {profile?.type ? (
          <p className="mt-2">
            {profile.type} {profile.curl} · porosidad {profile.porosity.toLowerCase()} · densidad {profile.density.toLowerCase()} · {profile.thickness.toLowerCase()} · cuero {profile.scalp.toLowerCase()} · fibra {profile.fiber.toLowerCase()}.
          </p>
        ) : (
          <p className="muted mt-2">Todavía no hay ficha.</p>
        )}
        <Link to="/analizador" className="btn mt-3">
          {profile ? "Actualizar ficha" : "Crear ficha"}
        </Link>
      </section>

      <section className="card px-4 py-4">
        <h2 className="text-3xl">En este dispositivo</h2>
        <ul className="mt-2 space-y-1 text-sm">
          <li>{products.length} productos</li>
          <li>{routines.length} rutinas</li>
          <li>{chats.length} mensajes en el historial del asistente</li>
          <li>{Object.keys(quizScores).length} quizzes de la academia</li>
        </ul>
        <h3 className="mt-4 text-2xl">Favoritos</h3>
        <ul className="mt-2 space-y-1">
          {favoriteLooks.length + favoriteArticles.length === 0 ? <li className="muted text-sm">Aún no has guardado ninguno.</li> : null}
          {favoriteLooks.map((id) => {
            const look = LOOKS.find((item) => item.id === id);
            return look ? (
              <li key={id}>
                <Link to="/peinados">{look.title}</Link>
              </li>
            ) : null;
          })}
          {favoriteArticles.map((slug) => {
            const article = ARTICLES.find((item) => item.slug === slug);
            return article ? (
              <li key={slug}>
                <Link to="/academia" search={{ a: slug }}>
                  {article.title}
                </Link>
              </li>
            ) : null;
          })}
        </ul>
        <Link to="/asistente" className="btn mt-3">
          Ver historial del asistente
        </Link>
      </section>

      <section className="card px-4 py-4">
        <h2 className="text-3xl">Avisos</h2>
        <label className="mt-2 flex items-center gap-2">
          <input type="checkbox" checked={notifications} onChange={(e) => void enableNotifications(e.target.checked)} />
          Avisarme de las rutinas cuando la app está abierta
        </label>
        <p className="muted mt-2 text-sm">El navegador tiene que permitirlo. Con la pantalla bloqueada no hay un servicio detrás.</p>
      </section>

      <section className="card px-4 py-4">
        <h2 className="text-3xl">Licencia HA-</h2>
        <p className="mt-2 text-sm">
          El Generador de Claves 1.3.0 crea solo la clave privada de hAIr Assistant la primera vez que abres la bóveda. En Ajustes exporta la clave pública, pégala aquí y genera una clave con este ID. Ediciones Tienda, Pro y Prueba. La privada no viaja a GitHub.
        </p>
        <p className="mt-3 font-medium">ID de este dispositivo</p>
        <p className="mt-1 text-lg tracking-wide" style={{ fontVariantNumeric: "tabular-nums" }}>{license.deviceId || "Generando…"}</p>
        <button className="btn mt-2" onClick={() => void copyId()} disabled={!license.deviceId}>
          Copiar ID
        </button>
        <label className="field mt-4">
          <span>Clave pública (.pem)</span>
          <textarea value={pem} onChange={(e) => setPem(e.target.value)} placeholder="-----BEGIN PUBLIC KEY-----" />
        </label>
        <button className="btn mt-2" type="button" onClick={() => void savePem()}>
          Guardar clave pública
        </button>
        <label className="field mt-4">
          <span>Clave de licencia</span>
          <textarea value={key} onChange={(e) => setKey(e.target.value)} placeholder="HA-…." />
        </label>
        <div className="mt-2 flex flex-wrap gap-2">
          <button className="btn btn-primary" onClick={() => void activate()}>
            Activar
          </button>
          {active ? (
            <button className="btn" onClick={() => { clearLicense(); setNotice("Licencia retirada de este dispositivo."); }}>
              Quitar licencia
            </button>
          ) : null}
        </div>
        {active ? (
          <p className="mt-3 text-sm">
            {license.cliente} · {license.edicion}
            {license.caduca ? ` · caduca ${license.caduca}` : " · sin caducidad"}
          </p>
        ) : null}
        {notice ? <p className="mt-2 text-sm">{notice}</p> : null}
      </section>

      <section className="card px-4 py-4">
        <h2 className="text-3xl">Privacidad</h2>
        <p className="mt-2 text-sm">
          Nombre, ficha, fotos, rutinas, productos y el historial del chat se quedan en este navegador. Las consultas a la IA y las fotos que pidas leer salen solo cuando pulsas enviar, hacia el servicio de IA de la aplicación. No hay cuenta ni nube propia.
        </p>
      </section>
    </div>
  );
}
