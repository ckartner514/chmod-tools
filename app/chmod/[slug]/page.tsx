import type { Metadata } from "next";
import CopyButton from "@/app/CopyButton";

type Props = {
  params: Promise<{ slug: string }>;
};

const permissions: Record<string, {
  description: string;
  owner: string;
  group: string;
  others: string;
  example: string;
  when: string;
  recursive: string;
}> = {
  "755": {
    description: "Owner can read, write, execute. Group and others can read and execute.",
    owner: "rwx",
    group: "r-x",
    others: "r-x",
    example: "chmod 755 script.sh",
    recursive: "chmod -R 755 /var/www/html",
    when: "Use 755 for executables, scripts, and public directories. It's the standard permission for web server directories and any file that needs to be executed by other users.",
  },
  "644": {
    description: "Owner can read and write. Group and others can only read.",
    owner: "rw-",
    group: "r--",
    others: "r--",
    example: "chmod 644 index.html",
    recursive: "chmod -R 644 /var/www/html",
    when: "Use 644 for regular files like HTML, CSS, images, and config files. It's the standard permission for web server files that need to be readable by everyone but only editable by the owner.",
  },
  "777": {
    description: "Everyone can read, write and execute. Use with caution.",
    owner: "rwx",
    group: "rwx",
    others: "rwx",
    example: "chmod 777 file.sh",
    recursive: "chmod -R 777 /tmp/shared",
    when: "Avoid 777 in production — it gives full access to everyone. Only use it for temporary shared directories or when debugging permission issues. Never use it on sensitive files.",
  },
  "600": {
    description: "Owner can read and write. No access for group or others.",
    owner: "rw-",
    group: "---",
    others: "---",
    example: "chmod 600 ~/.ssh/id_rsa",
    recursive: "chmod -R 600 ~/.ssh",
    when: "Use 600 for private files like SSH keys, passwords, and sensitive config files. SSH will actually refuse to use a key file that is not set to 600 or stricter.",
  },
  "700": {
    description: "Owner can read, write and execute. No access for group or others.",
    owner: "rwx",
    group: "---",
    others: "---",
    example: "chmod 700 ~/private-dir",
    recursive: "chmod -R 700 ~/private-dir",
    when: "Use 700 for private directories and scripts that should only be accessible by the owner. Common for home directories and personal scripts with sensitive logic.",
  },
  "400": {
    description: "Owner can only read. No write or execute for anyone.",
    owner: "r--",
    group: "---",
    others: "---",
    example: "chmod 400 secret.txt",
    recursive: "chmod -R 400 ~/backups",
    when: "Use 400 for read-only files that should never be modified — backups, certificates, or archive files. It prevents accidental overwrites even by the owner.",
  },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const perm = permissions[slug];
  if (!perm) return { title: "chmod " + slug + " — chmod.tools" };
  return {
    title: "chmod " + slug + " — " + perm.description,
    description: "What does chmod " + slug + " mean? " + perm.description + " Example: " + perm.example,
  };
}

export default async function ChmodPage({ params }: Props) {
  const { slug } = await params;
  const perm = permissions[slug];

  if (!perm) {
    return (
      <main className="min-h-screen" style={{ background: "var(--background)", color: "var(--foreground)" }}>
        <div className="max-w-3xl mx-auto px-6 py-16">
          <a href="/" className="text-sm mb-8 block" style={{ color: "#4ade80" }}>← chmod.tools</a>
          <h1 className="text-3xl font-bold font-mono">chmod {slug}</h1>
          <p className="mt-4" style={{ color: "#888" }}>Permission not found.</p>
        </div>
      </main>
    );
  }

  return (
    <>
      <style>{`
        .back-link { color: #4ade80; text-decoration: none; font-size: 14px; }
        .back-link:hover { text-decoration: underline; }
        .perm-block { border: 1px solid #222; border-radius: 8px; padding: 16px; }
        .example-block { background: #111; border-radius: 8px; padding: 16px; }
        .when-block { border: 1px solid #222; border-radius: 8px; padding: 20px; margin-top: 16px; }
      `}</style>
      <main className="min-h-screen" style={{ background: "var(--background)", color: "var(--foreground)" }}>
        <div className="max-w-3xl mx-auto px-6 py-16">

          <a href="/" className="back-link mb-8 block">← chmod.tools</a>

          <p className="text-sm font-bold mb-4" style={{ color: "#4ade80" }}>CHMOD.TOOLS</p>
          <h1 className="text-4xl font-bold font-mono mb-3">chmod {slug}</h1>
          <p className="text-base mb-12" style={{ color: "#888" }}>{perm.description}</p>

          <div className="grid grid-cols-3 gap-4 mb-8">
            {[
              { label: "owner", value: perm.owner },
              { label: "group", value: perm.group },
              { label: "others", value: perm.others },
            ].map((item) => (
              <div key={item.label} className="perm-block">
                <div className="text-xs uppercase tracking-widest mb-2" style={{ color: "#555" }}>{item.label}</div>
                <div className="text-2xl font-bold font-mono">{item.value}</div>
              </div>
            ))}
          </div>

          <div className="example-block mb-4">
            <div className="flex items-center justify-between mb-2">
              <div className="text-xs uppercase tracking-widest" style={{ color: "#555" }}>example</div>
              <CopyButton text={perm.example} />
            </div>
            <div className="font-mono" style={{ color: "#4ade80" }}>{perm.example}</div>
          </div>

          <div className="example-block mb-8">
            <div className="flex items-center justify-between mb-2">
              <div className="text-xs uppercase tracking-widest" style={{ color: "#555" }}>recursive</div>
              <CopyButton text={perm.recursive} />
            </div>
            <div className="font-mono" style={{ color: "#4ade80" }}>{perm.recursive}</div>
          </div>

          <div className="when-block">
            <div className="text-xs uppercase tracking-widest mb-3" style={{ color: "#555" }}>when to use</div>
            <p style={{ color: "#aaa", lineHeight: "1.7" }}>{perm.when}</p>
          </div>

        </div>
      </main>
    </>
  );
}