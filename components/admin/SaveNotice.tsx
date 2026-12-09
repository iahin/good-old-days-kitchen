export function SaveNotice({ result }: { result: unknown }) {
  if (result !== "saved" && result !== "deleted") return null;
  return (
    <p role="status" className="office-notice">
      {result === "saved" ? "Changes saved." : "Record deleted."}
    </p>
  );
}
