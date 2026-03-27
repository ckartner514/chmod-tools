const permissions = [
  { code: "755", desc: "standard executable" },
  { code: "644", desc: "standard file" },
  { code: "777", desc: "read/write/execute all" },
  { code: "600", desc: "private file" },
  { code: "700", desc: "private directory" },
  { code: "400", desc: "read-only" },
];

export default function Home() {
  return (
    <>
      <style>{`
        .perm-card {
          display: block;
          border: 1px solid #222;
          border-radius: 8px;
          padding: 16px;
          transition: border-color 0.15s;
          text-decoration: none;
        }
        .perm-card:hover {
          border-color: #4ade80;
        }
      `}</style>
      <main className="min-h-screen" style={{ background: "var(--background)", color: "var(--foreground)" }}>
        <div className="max-w-3xl mx-auto px-6 py-16">

          <div className="mb-12">
            <p className="text-sm font-bold mb-4" style={{ color: "var(--accent)" }}>
              CHMOD.TOOLS
            </p>
            <h1 className="text-4xl font-bold mb-4">
              Fast Unix permissions reference.
            </h1>
            <p style={{ color: "#888" }} className="text-base">
              Clear explanations and examples for chmod, file permissions, and access control.
            </p>
          </div>

          <div className="mb-4 text-xs uppercase tracking-widest" style={{ color: "#555" }}>
            Common permissions
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {permissions.map((p) => (
              <a key={p.code} href={"/chmod/" + p.code} className="perm-card">
                <div className="text-lg font-bold font-mono" style={{ color: "var(--foreground)" }}>{p.code}</div>
                <div className="text-sm mt-1" style={{ color: "#888" }}>{p.desc}</div>
              </a>
            ))}
          </div>

        </div>
      </main>
    </>
  );
}