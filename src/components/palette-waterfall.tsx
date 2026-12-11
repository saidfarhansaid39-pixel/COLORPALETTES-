const PALETTES: string[][] = [
  ["#FFBE86", "#FFE156", "#FFE9CE", "#FFB5C2", "#3777FF"],
  ["#7A5DFA", "#C879FF", "#FFB7FF", "#37F8FF", "#CAFF8A"],
  ["#006D77", "#7CCCC3", "#ECF7FA", "#FFDDD2", "#ED906D"],
  ["#1B4332", "#2D6A4F", "#40916C", "#74C69D", "#D8F3DC"],
  ["#03045E", "#0077B6", "#00B4D8", "#90E0EF", "#CAF0F8"],
  ["#FF99C8", "#FCF6BD", "#D0F4DE", "#A9DEF9", "#E4C1F9"],
  ["#9C6644", "#B08968", "#DDB892", "#E6CCB2", "#EDE0D4"],
  ["#590D22", "#800F2F", "#A4133C", "#C9184A", "#FF758F"],
  ["#F94144", "#F3722C", "#F8961E", "#F9C74F", "#90BE6D"],
  ["#F8F9FA", "#E9ECEF", "#DEE2E6", "#CED4DA", "#ADB5BD"],
  ["#0B132B", "#1C2541", "#3A506B", "#5BC0BE", "#6FFFE9"],
  ["#FFCDB2", "#FFB4A2", "#E5989B", "#B5838D", "#6D6875"],
  ["#D9ED92", "#B5E48C", "#99D98C", "#76C893", "#52B69A"],
  ["#10002B", "#240046", "#3C096C", "#5A189A", "#7B2CBF"],
  ["#FFF0F3", "#FFCCD5", "#FFB3C1", "#FF8FA3", "#C9184A"],
  ["#22223B", "#4A4E69", "#9A8C98", "#C9ADA7", "#F2E9E4"],
  ["#FF6B35", "#F7C59F", "#EFEFD0", "#004E89", "#1A936F"],
  ["#06D6A0", "#118AB2", "#073B4C", "#FFD166", "#EF476F"],
];

const ROW_DELAYS = ["0s", "-10s", "-8s", "-6s", "-4s", "-2s"];
const PALETTES_PER_ROW = 3;

export function PaletteWaterfall() {
  return (
    <div className="palette-waterfall" aria-hidden="true">
      {ROW_DELAYS.map((delay, row) => (
        <div
          key={row}
          className="palette-waterfall-row"
          style={{ animationDelay: delay }}
        >
          {Array.from({ length: PALETTES_PER_ROW }).map((_, col) => {
            const palette = PALETTES[(row * PALETTES_PER_ROW + col) % PALETTES.length];
            return (
              <div key={col} className="palette-waterfall-set">
                {palette.map((color, i) => (
                  <span key={i} style={{ backgroundColor: color }} />
                ))}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
