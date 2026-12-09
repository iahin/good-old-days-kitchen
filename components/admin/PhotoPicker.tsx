"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { photos } from "@/lib/kitchen/seed.mjs";

type Photo = { name: string; path: string };
const originals = photos.map((path) => ({
  path,
  name: path.split("/dish-")[1].replace(".jpg", "").replaceAll("-", " "),
}));
export function PhotoPicker({ initial }: { initial: string }) {
  const [selected, setSelected] = useState(initial),
    [search, setSearch] = useState(""),
    [uploaded, setUploaded] = useState<Photo[]>([]);
  const [more, setMore] = useState(false),
    [offset, setOffset] = useState(0),
    [open, setOpen] = useState(false),
    [revision, reload] = useState(0);
  const [loading, setLoading] = useState(false),
    [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  const dialog = useRef<HTMLDialogElement>(null),
    file = useRef<HTMLInputElement>(null);
  function close() {
    dialog.current?.close();
  }
  async function upload(photo: File) {
    if (busy) return;
    if (photo.size > 4 * 1024 * 1024) {
      setError("Choose a photo under 4 MB.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const r = await fetch(
        "/admin/media?name=" + encodeURIComponent(photo.name),
        {
          method: "POST",
          headers: { "x-kitchen-upload": "photo" },
          body: photo,
        },
      );
      const result = await r.json();
      if (!r.ok) throw Error(result.error || "Upload failed. Try again.");
      setSelected(result.path);
      reload((n) => n + 1);
      close();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed. Try again.");
    } finally {
      setBusy(false);
      if (file.current) file.current.value = "";
    }
  }
  useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const r = await fetch(
          "/admin/media?" +
            new URLSearchParams({ q: search, offset: String(offset) }),
          { signal: controller.signal },
        );
        if (!r.ok) throw Error();
        const result = await r.json();
        if (!controller.signal.aborted) {
          setUploaded((prev) =>
            offset ? [...prev, ...result.photos] : result.photos,
          );
          setMore(result.more);
        }
      } catch {
        if (!controller.signal.aborted)
          setError("The photo library could not load. Open it again to retry.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 120);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [open, search, offset, revision]);
  const options = [
    ...originals.filter((p) => p.name.includes(search.toLowerCase().trim())),
    ...uploaded,
  ];
  return (
    <section className="office-group photo-field">
      <h2>Dish photo</h2>
      <p>Choose the image customers see on the menu.</p>
      <input type="hidden" name="image" value={selected} />
      <div className="photo-selection">
        {selected ? (
          <Image
            unoptimized
            src={selected}
            alt="Selected dish photo"
            width={144}
            height={104}
          />
        ) : (
          <div className="photo-empty">No photo</div>
        )}
        <div className="photo-actions">
          <button
            type="button"
            className="office-secondary"
            onClick={() => {
              setOpen(true);
              setError("");
              setSearch("");
              setOffset(0);
              dialog.current?.showModal();
            }}
          >
            {selected ? "Change photo" : "Choose photo"}
          </button>
          {selected && (
            <button
              type="button"
              className="office-text"
              onClick={() => setSelected("")}
            >
              Remove photo
            </button>
          )}
        </div>
      </div>
      <dialog
        ref={dialog}
        className="office-dialog"
        aria-label="Dish photo library"
        onClose={() => setOpen(false)}
        onCancel={(e) => {
          if (busy) e.preventDefault();
        }}
      >
        <div className="dialog-head">
          <div>
            <h2>Dish photo library</h2>
            <p>Choose a photo, or upload one from your device.</p>
          </div>
          <button
            type="button"
            disabled={busy}
            aria-label="Close photo library"
            onClick={close}
          >
            ×
          </button>
        </div>
        <div className="photo-tools">
          <input
            type="search"
            aria-label="Find a photo"
            placeholder="Find a photo…"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setOffset(0);
              setUploaded([]);
            }}
          />
          <input
            type="file"
            hidden
            accept="image/jpeg,image/png,image/webp"
            ref={file}
            onChange={(e) => {
              if (e.target.files?.[0]) void upload(e.target.files[0]);
            }}
          />
          <button
            type="button"
            className="office-button"
            disabled={busy}
            onClick={() => file.current?.click()}
          >
            {busy ? "Uploading…" : "Upload photo"}
          </button>
        </div>
        {error && (
          <p className="office-error" role="alert">
            {error}
          </p>
        )}
        <div className="photo-grid" aria-busy={loading}>
          {options.map((photo) => (
            <button
              key={photo.path}
              type="button"
              disabled={busy}
              aria-pressed={selected === photo.path}
              onClick={() => {
                setSelected(photo.path);
                close();
              }}
            >
              <Image
                unoptimized
                src={photo.path}
                alt=""
                width={180}
                height={120}
              />
              <span>{photo.name}</span>
            </button>
          ))}
        </div>
        {!options.length && !loading && (
          <p>No matching photos. Try another name or upload one.</p>
        )}
        {loading && <p role="status">Loading photos…</p>}
        {more && (
          <button
            type="button"
            disabled={loading}
            className="office-secondary"
            onClick={() => setOffset(uploaded.length)}
          >
            Show more photos
          </button>
        )}
        <p className="dialog-foot">JPG, PNG or WebP · Up to 4 MB</p>
      </dialog>
    </section>
  );
}
