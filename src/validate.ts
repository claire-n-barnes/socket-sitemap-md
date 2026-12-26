import net from "node:net";
const sock = process.argv[2] ?? "/tmp/sitemap.sock";
const client = net.createConnection(sock);
const rows: string[] = ["| path | status |", "| --- | --- |"];
client.on("data", (buf) => {
  for (const line of buf.toString().split("\n")) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    rows.push(`| ${t} | ${t.startsWith("https://") ? "ok" : "invalid"} |`);
  }
});
client.on("end", () => console.log(rows.join("\n")));