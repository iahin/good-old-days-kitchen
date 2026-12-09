import { OrderBoard } from "@/components/admin/OrderBoard";
import { RegisterControls } from "@/components/admin/RegisterControls";
import { SaveNotice } from "@/components/admin/SaveNotice";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireStaff } from "@/lib/kitchen/auth";
import { isSection, sections } from "@/lib/kitchen/sections";
import { register, type Params } from "@/lib/kitchen/registers";
import { eventDate, price } from "@/lib/kitchen/model";
import { OrderStages } from "@/components/admin/OrderStages";
import { CashTotals } from "@/components/admin/CashTotals";
export default async function Records({
  params,
  searchParams,
}: {
  params: Promise<{ section: string }>;
  searchParams: Promise<Params>;
}) {
  await requireStaff();
  const { section } = await params;
  if (!isSection(section)) notFound();
  const query = await searchParams;
  const spec = sections[section],
    data = await register(section, query),
    base = "/admin/" + section;
  const board = section === "orders" && query.view === "board";
  function url(overrides: Record<string, string>) {
    return (
      base +
      "?" +
      new URLSearchParams({
        q: data.q,
        filter: data.filter,
        sort: data.sort,
        dir: data.descending ? "desc" : "asc",
        page: String(data.page),
        ...overrides,
      })
    );
  }
  return (
    <>
      <SaveNotice result={query.result} />
      <div className="office-heading">
        <div>
          <h1>{spec.title}</h1>
          <p>{spec.description}</p>
        </div>
        <Link href={base + "/new"} className="office-button">
          + {spec.action}
        </Link>
      </div>
      {section === "orders" && (
        <nav className="order-view" aria-label="Order layout">
          <Link
            aria-current={!board ? "page" : undefined}
            href={url({ view: "list" })}
          >
            Table
          </Link>
          <Link
            aria-current={board ? "page" : undefined}
            href={url({ view: "board" })}
          >
            Service board
          </Link>
        </nav>
      )}
      {section === "orders" && !board && (
        <OrderStages filter={data.filter} query={data.q} />
      )}
      {section === "accounting" && <CashTotals />}
      {board ? (
        <section className="office-card">
          <OrderBoard query={data.q} filter={data.filter} />
        </section>
      ) : (
        <section className="office-card">
          <RegisterControls
            section={section}
            title={spec.title}
            columns={data.columns}
            options={data.options}
            query={data.q}
            filter={data.filter}
          >
            <div className="office-scroll">
              <table>
                <caption className="sr-only">{spec.title}</caption>
                <thead>
                  <tr>
                    {data.columns.map(([key, label]) => (
                      <th
                        key={key}
                        aria-sort={
                          data.sort === key
                            ? data.descending
                              ? "descending"
                              : "ascending"
                            : "none"
                        }
                      >
                        <Link
                          href={url({
                            sort: key,
                            dir:
                              data.sort === key && !data.descending
                                ? "desc"
                                : "asc",
                            page: "1",
                          })}
                        >
                          {label}{" "}
                          {data.sort === key
                            ? data.descending
                              ? "↓"
                              : "↑"
                            : "↕"}
                        </Link>
                      </th>
                    ))}
                    <th>
                      <span className="sr-only">Open record</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {data.rows.map((row) => (
                    <tr key={row.id}>
                      {data.columns.map(([key, , format], i) => {
                        const v = row[key];
                        const value =
                          v == null
                            ? "—"
                            : format === "money"
                              ? price(Number(v))
                              : format === "number"
                                ? Number(v).toLocaleString("en-PH", {
                                    maximumFractionDigits: 3,
                                  })
                                : format === "datetime"
                                  ? new Date(v).toLocaleString("en-PH", {
                                      dateStyle: "medium",
                                      timeStyle: "short",
                                      timeZone: "Asia/Manila",
                                    })
                                  : format === "date"
                                    ? v instanceof Date
                                      ? v.toLocaleDateString("en-PH", {
                                          timeZone: "Asia/Manila",
                                        })
                                      : eventDate(String(v))
                                    : String(v);
                        return (
                          <td key={key}>
                            {i === 0 ? (
                              <Link
                                className="record-link"
                                href={base + "/" + row.id}
                              >
                                {value}
                              </Link>
                            ) : format === "badge" ? (
                              <span
                                className="office-status"
                                data-value={value}
                              >
                                {value}
                              </span>
                            ) : (
                              value
                            )}
                          </td>
                        );
                      })}
                      <td>
                        <Link
                          href={base + "/" + row.id}
                          aria-label={
                            "Open " +
                            spec.singular +
                            " " +
                            row[data.columns[0][0]]
                          }
                        >
                          Open →
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {!data.rows.length && (
              <p className="office-empty">
                {data.q || data.filter
                  ? "No matching records. Clear the filters to see more."
                  : "No records yet. Add the first " +
                    spec.singular +
                    " to get started."}
              </p>
            )}
            <div className="office-pager">
              <span>
                {data.total} records · Page {data.page} of {data.pages}
              </span>
              <div>
                {data.page > 1 && (
                  <Link href={url({ page: String(data.page - 1) })}>
                    ← Previous
                  </Link>
                )}
                {data.page < data.pages && (
                  <Link href={url({ page: String(data.page + 1) })}>
                    Next →
                  </Link>
                )}
              </div>
            </div>
          </RegisterControls>
        </section>
      )}
    </>
  );
}
