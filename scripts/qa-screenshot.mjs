import { spawn } from "node:child_process";
import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const root = process.cwd();
const artifactDir = path.join(root, "qa-artifacts");
await fs.mkdir(artifactDir, { recursive: true });

const server = spawn(
  process.platform === "win32" ? "npx.cmd" : "npx",
  ["vite", "preview", "--host", "127.0.0.1", "--port", "4173"],
  { cwd: root, stdio: ["ignore", "pipe", "pipe"] },
);

let logs = "";
server.stdout.on("data", (data) => {
  logs += data.toString();
});
server.stderr.on("data", (data) => {
  logs += data.toString();
});

async function waitForServer() {
  const url = "http://127.0.0.1:4173/legal-ai-product-portfolio/";
  for (let i = 0; i < 80; i += 1) {
    try {
      const response = await fetch(url);
      if (response.ok) return url;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }
  throw new Error(`Preview server did not start. Logs:\n${logs}`);
}

try {
  const url = await waitForServer();
  const browser = await chromium.launch();
  const desktop = await browser.newPage({ viewport: { width: 1440, height: 1100 }, deviceScaleFactor: 1 });
  await desktop.goto(url, { waitUntil: "networkidle" });

  const requiredText = [
    "法律 AI 合同审查助手",
    "直接对齐岗位要求",
    "把岗位要求逐条转成证据",
    "投递材料包",
    "可点击交互原型",
    "运营落地与指标设计",
    "30 秒投递摘要",
  ];

  for (const text of requiredText) {
    const count = await desktop.getByText(text, { exact: false }).count();
    if (count === 0) {
      throw new Error(`Missing required text: ${text}`);
    }
  }

  const materialLinks = await desktop.locator(".material-card").evaluateAll((items) =>
    items.map((item) => (item instanceof HTMLAnchorElement ? item.href : "")),
  );
  if (materialLinks.length !== 4 || materialLinks.some((href) => !href.includes("github.com/ganlin770/legal-ai-product-portfolio/blob/main/docs/"))) {
    throw new Error(`Unexpected material links: ${materialLinks.join(", ")}`);
  }

  await desktop.screenshot({ path: path.join(artifactDir, "desktop-home.png"), fullPage: true });

  await desktop.getByRole("button", { name: /风险详情/ }).click();
  await desktop.getByRole("button", { name: /知识产权归属边界不清/ }).click();
  await desktop.screenshot({ path: path.join(artifactDir, "desktop-prototype-interaction.png"), fullPage: false });

  const mobile = await browser.newPage({ viewport: { width: 390, height: 900 }, isMobile: true });
  await mobile.goto(url, { waitUntil: "networkidle" });
  await mobile.screenshot({ path: path.join(artifactDir, "mobile-home.png"), fullPage: true });

  await browser.close();
  await fs.writeFile(
    path.join(artifactDir, "qa-summary.json"),
    JSON.stringify(
      {
        ok: true,
        checkedAt: new Date().toISOString(),
        url,
        screenshots: ["desktop-home.png", "desktop-prototype-interaction.png", "mobile-home.png"],
        requiredText,
      },
      null,
      2,
    ),
  );
} finally {
  server.kill("SIGTERM");
}
