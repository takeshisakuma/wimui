import palette from "../../src/data/chart-palette.json";
import { T } from "../T";

const MODES = ["light", "dark"] as const;

/** グラフの色の根拠（色そのもの・隣り合う色の差・背景）を、生成したデータから表にする。 */
export function ChartColorEvidence() {
  return (
    <>
      <table>
        <thead>
          <tr>
            <th><T k="doc.charts_color_evidence_col_series" /></th>
            <th><T k="doc.charts_color_evidence_col_light" /></th>
            <th><T k="doc.charts_color_evidence_col_dark" /></th>
          </tr>
        </thead>
        <tbody>
          {[...palette.modes.light.series, palette.modes.light.neutral].map((light, i) => {
            const dark = [...palette.modes.dark.series, palette.modes.dark.neutral][i];
            const cell = (c: { hex: string; pccs: string; contrast: number }) => (
              <>
                <span className="wim-chart-swatch" style={{ background: c.hex }} />
                <code>{c.pccs}</code> {c.hex} · {c.contrast.toFixed(2)}:1
              </>
            );
            return (
              <tr key={light.token}>
                <td><code>{light.token}</code></td>
                <td>{cell(light)}</td>
                <td>{cell(dark)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <table>
        <thead>
          <tr>
            <th><T k="doc.charts_color_evidence_col_metric" /></th>
            <th><T k="doc.charts_color_evidence_col_light" /></th>
            <th><T k="doc.charts_color_evidence_col_dark" /></th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <T k="doc.charts_color_evidence_row_normal" /> (&ge; {palette.thresholds.normalDeltaEFloor})
            </td>
            {MODES.map((mode) => {
              const s = palette.modes[mode].separation.normal;
              return (
                <td key={mode}>
                  {s.deltaE.toFixed(1)} — <code>{s.between[0]}</code> / <code>{s.between[1]}</code>
                </td>
              );
            })}
          </tr>
          <tr>
            <td>
              <T k="doc.charts_color_evidence_row_cvd" /> (&ge; {palette.thresholds.cvdDeltaEFloor})
            </td>
            {MODES.map((mode) => {
              const s = palette.modes[mode].separation.cvd;
              return (
                <td key={mode}>
                  {s.deltaE.toFixed(1)} — <code>{s.between[0]}</code> / <code>{s.between[1]}</code> ({s.kind})
                </td>
              );
            })}
          </tr>
          <tr>
            <td>
              <T k="doc.charts_color_evidence_row_surface" />
            </td>
            {MODES.map((mode) => (
              <td key={mode}>
                <span
                  className="wim-chart-swatch"
                  style={{ background: palette.modes[mode].surface }}
                />
                {palette.modes[mode].surface}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </>
  );
}
