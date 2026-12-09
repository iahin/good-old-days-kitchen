import Link from "next/link";
import Image from "next/image";
import { requireStaff } from "@/lib/kitchen/auth";
import { orderCursor } from "@/lib/kitchen/alerts";
import { OfficeShell } from "@/components/admin/OfficeShell";
import { OfficeNav } from "@/components/admin/OfficeNav";
import { OrderAlerts } from "@/components/admin/OrderAlerts";
import { signOut } from "../auth-actions";
export default async function Workspace({
  children,
}: {
  children: React.ReactNode;
}) {
  const staff = await requireStaff();
  const rail = (
    <>
      {" "}
      <Link className="office-brand" href="/admin">
        <Image src="/images/logo.png" alt="" width={42} height={42} />
        <span>
          Good Old Days<small>Kitchen office</small>
        </span>
      </Link>
      <OfficeNav />
      <div className="office-account">
        <Link href="/">View website ↗</Link>
        <span>{staff.email}</span>
        {staff.id !== "local-test" && (
          <form action={signOut}>
            <button>Sign out</button>
          </form>
        )}
      </div>
    </>
  );
  return (
    <OfficeShell
      rail={rail}
      alerts={<OrderAlerts initial={await orderCursor()} staff={staff.id} />}
    >
      {children}
    </OfficeShell>
  );
}
