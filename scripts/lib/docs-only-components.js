/**
 * カタログ（src/data/components.json）に載っているが、配っていない名前。
 * 文書サイトの部品か、カテゴリの概要ページで、利用者は import できない。
 *
 * `check_consistency.js`（実装が無くてよい名前）と `generate-llms.js`（AI 向けの案内に載せない名前）が使う。
 */
export const DOCS_ONLY_COMPONENTS = new Set([
  'T', 'SourceCode', 'RefTable', 'Meta', 'Canvas', 'Controls',
  'PlatformIcons', 'colorSwatch', 'ContrastChecker',
  'Charts', // チャートカテゴリの概要ページ（src/components に実体なし）
]);
