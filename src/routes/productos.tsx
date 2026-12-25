import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { PageTitle } from "@/components/shell";
import { compressImage } from "@/lib/images";
import { newId, PRODUCT_CATEGORIES, useHair, type Product } from "@/lib/store";

export const Route = createFileRoute("/productos")({ component: ProductsPage });

function empty(): Product {
  return { id: newId(), name: "", brand: "", category: "Champús", ingredients: "", rating: 0, notes: "", photo: "", createdAt: new Date().toISOString() };
}

function ProductsPage() {
  const products = useHair((s) => s.products);
  const saveProduct = useHair((s) => s.saveProduct);
  const removeProduct = useHair((s) => s.removeProduct);
  const [filter, setFilter] = useState("Todos");
  const [editing, setEditing] = useState<Product | null>(null);
  const [confirm, setConfirm] = useState("");
  const visible = filter === "Todos" ? products : products.filter((p) => p.category === filter);

  return (
    <div>
      <PageTitle title="Mis productos" kicker="Tocador" />
      <div className="flex gap-2 overflow-x-auto pb-2">
        {["Todos", ...PRODUCT_CATEGORIES].map((cat) => (
          <button key={cat} className="chip shrink-0" data-on={filter === cat} onClick={() => setFilter(cat)}>
            {cat}
          </button>
        ))}
      </div>
      <button className="btn btn-primary mt-3" onClick={() => setEditing(empty())}>
        Añadir producto
      </button>
      <ul className="mt-4 space-y-3">
        {visible.length === 0 ? <li className="muted">No hay productos en esta categoría.</li> : null}
        {visible.map((product) => (
          <li key={product.id} className="card overflow-hidden">
            <div className="flex gap-3 p-3">
              {product.photo ? (
                <img src={product.photo} alt="" className="h-24 w-20 rounded-2xl object-cover" />
              ) : (
                <div className="grid h-24 w-20 place-items-center rounded-2xl bg-blush text-sm text-muted">Sin foto</div>
              )}
              <div className="min-w-0 flex-1">
                <p className="kicker">{product.category}</p>
                <p className="text-2xl" style={{ fontFamily: "var(--font-display)" }}>{product.name}</p>
                <p className="muted text-sm">{product.brand || "Sin marca"} · {product.rating ? `${product.rating}/5` : "sin valorar"}</p>
                <div className="mt-2 flex gap-2">
                  <button className="btn" onClick={() => setEditing(product)}>
                    Editar
                  </button>
                  {confirm === product.id ? (
                    <button className="btn" onClick={() => { removeProduct(product.id); setConfirm(""); }}>
                      Confirmar
                    </button>
                  ) : (
                    <button className="btn" onClick={() => setConfirm(product.id)}>
                      Eliminar
                    </button>
                  )}
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>

      {editing ? (
        <form
          className="card mt-4 space-y-3 px-4 py-4"
          onSubmit={(e) => {
            e.preventDefault();
            if (!editing.name.trim()) return;
            try {
              saveProduct({ ...editing, name: editing.name.trim() });
              setEditing(null);
            } catch {
              toast.error("No cabe en la memoria del navegador. Quita alguna foto.");
            }
          }}
        >
          <h2 className="text-3xl">{products.some((p) => p.id === editing.id) ? "Editar" : "Nuevo producto"}</h2>
          <label className="field">
            <span>Nombre</span>
            <input value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} />
          </label>
          <label className="field">
            <span>Marca</span>
            <input value={editing.brand} onChange={(e) => setEditing({ ...editing, brand: e.target.value })} />
          </label>
          <label className="field">
            <span>Categoría</span>
            <select value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value })}>
              {PRODUCT_CATEGORIES.map((cat) => (
                <option key={cat}>{cat}</option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Valoración personal</span>
            <input type="number" min={0} max={5} value={editing.rating} onChange={(e) => setEditing({ ...editing, rating: Number(e.target.value) })} />
          </label>
          <label className="field">
            <span>Ingredientes</span>
            <textarea value={editing.ingredients} onChange={(e) => setEditing({ ...editing, ingredients: e.target.value })} />
          </label>
          <label className="field">
            <span>Notas</span>
            <textarea value={editing.notes} onChange={(e) => setEditing({ ...editing, notes: e.target.value })} />
          </label>
          <label className="field">
            <span>Fotografía</span>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                void compressImage(file, 800, 0.68)
                  .then((photo) => setEditing({ ...editing, photo }))
                  .catch((error: unknown) => toast.error(error instanceof Error ? error.message : "No se pudo usar la foto"));
              }}
            />
          </label>
          {editing.photo ? <img src={editing.photo} alt="" className="h-36 rounded-2xl object-cover" /> : null}
          <div className="flex gap-2">
            <button className="btn btn-primary" type="submit">Guardar</button>
            <button className="btn" type="button" onClick={() => setEditing(null)}>Cancelar</button>
          </div>
        </form>
      ) : null}
    </div>
  );
}
