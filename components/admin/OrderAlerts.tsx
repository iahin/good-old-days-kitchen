"use client";
import { OrderInbox } from "./OrderInbox";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ref } from "@/lib/kitchen/model";
type Alert = { cursor: string; id: string; created: boolean };
export function OrderAlerts({
  initial,
  staff,
}: {
  initial: string;
  staff: string;
}) {
  const router = useRouter();
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [state, setState] = useState("Live orders");
  const [revision, setRevision] = useState(initial);
  const [permission, setPermission] = useState("");
  useEffect(() => {
    let stopped = false,
      timer: ReturnType<typeof setTimeout>,
      busy = false,
      cursor = initial;
    const key = "order-cursor-" + staff;
    try {
      const saved = sessionStorage.getItem(key);
      if (saved && /^\d{1,18}$/.test(saved) && BigInt(saved) <= BigInt(initial))
        cursor = saved;
    } catch {}
    const controller = new AbortController();
    async function update() {
      if (stopped || busy) return;
      clearTimeout(timer);
      busy = true;
      try {
        const result = await fetch("/admin/alerts?after=" + cursor, {
          cache: "no-store",
          signal: controller.signal,
        });
        if (result.status === 401) {
          router.replace("/admin/sign-in");
          return;
        }
        if (!result.ok) throw Error();
        const { rows }: { rows: Alert[] } = await result.json();
        if (stopped) return;
        if ("Notification" in window) setPermission(Notification.permission);
        if (rows.length) {
          cursor = rows[rows.length - 1].cursor;
          setRevision(cursor);
          const created = rows.filter((row) => row.created);
          if (created.length) {
            setAlerts((previous) =>
              [...created].reverse().concat(previous).slice(0, 8),
            );
            if (
              "Notification" in window &&
              Notification.permission === "granted"
            ) {
              try {
                new Notification("New kitchen order", {
                  body: ref(created[0].id),
                  tag: "kitchen-orders",
                });
              } catch {}
            }
          }
          const path = window.location.pathname;
          if (
            path.split("/").filter(Boolean).length <= 2 ||
            (rows.some((row) => path === "/admin/orders/" + row.id) &&
              !document.querySelector(".order-edit[open]"))
          )
            router.refresh();
        }
        try {
          sessionStorage.setItem(key, cursor);
        } catch {}
        setState("Live orders");
      } catch {
        if (!stopped) setState("Reconnecting…");
      } finally {
        busy = false;
        if (!stopped) timer = setTimeout(update, 10000);
      }
    }
    void update();
    window.addEventListener("focus", update);
    return () => {
      stopped = true;
      controller.abort();
      clearTimeout(timer);
      window.removeEventListener("focus", update);
    };
  }, [initial, staff, router]);
  return (
    <OrderInbox
      unread={alerts.map((a) => a.id)}
      connected={state === "Live orders"}
      revision={revision}
      permission={permission}
      onRead={(id) => setAlerts((items) => items.filter((a) => a.id !== id))}
      onClear={() => setAlerts([])}
      onEnable={async () => {
        try {
          setPermission(await Notification.requestPermission());
        } catch {
          setPermission("denied");
        }
      }}
    />
  );
}
