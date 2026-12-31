/**
 * ビルド後に dist から配布不要なアセットを除去する。
 *
 * Vite は publicDir（public/）を dist へ丸ごとコピーするが、その大半は
 * Storybook / デモ専用アセットでありライブラリ利用者には不要:
 *   - demo/ images/ wimlogo.svg … ストーリー用のメディアアセット
 *   - locales/<lang>/docs_*.json, audit.json … ドキュメントページ専用の翻訳
 *   - locales/.sync-snapshot.json … i18n:sync の内部状態
 *
 * 部品が実行時に使う名前空間だけを残す（`wimui/locales/＊` の対象）。一覧は、内蔵の翻訳
 * （src/i18n/generated/、`i18n:bundle` の生成物）から引く。ここに書き並べていた間は、
 * あとから分かれた ai / layout / navigation / password が配布物から落ちていた。
 */

import fs from "fs";
import path from "path";

const distDir = "./dist";
const generatedDir = "./src/i18n/generated";
const KEEP_NAMESPACES = new Set(
  fs
    .readdirSync(generatedDir)
    .map((f) => f.replace(/\.ts$/, ".json"))
    // keys.ts / locales.ts は名前空間ではない（public/locales に同名の JSON が無い）
    .filter((f) => fs.existsSync(path.join("./public/locales/en", f))),
);
if (KEEP_NAMESPACES.size === 0) {
  console.error(`[prune-dist-assets] ${generatedDir} に名前空間がありません。npm run i18n:bundle を実行してください。`);
  process.exit(1);
}

let removed = 0;

function rm(target) {
  if (!fs.existsSync(target)) return;
  fs.rmSync(target, { recursive: true, force: true });
  removed++;
  console.log(`[prune-dist-assets] removed: ${target}`);
}

// ストーリー専用アセット
rm(path.join(distDir, "demo"));
rm(path.join(distDir, "images"));
rm(path.join(distDir, "wimlogo.svg"));

// ロケール: コンポーネント用 namespace 以外を削除
const localesDir = path.join(distDir, "locales");
if (fs.existsSync(localesDir)) {
  for (const entry of fs.readdirSync(localesDir, { withFileTypes: true })) {
    const full = path.join(localesDir, entry.name);
    if (entry.isFile()) {
      rm(full); // .sync-snapshot.json など locales 直下のファイル
      continue;
    }
    for (const file of fs.readdirSync(full)) {
      if (!KEEP_NAMESPACES.has(file)) rm(path.join(full, file));
    }
  }
}

console.log(`[prune-dist-assets] done (${removed} entries removed)`);
