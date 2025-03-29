import { tableLayout } from "../utils/roulette-data";

/**
 * Renders the Roulette table with number and category selections
 *
 * @param {Object} props - The component props
 * @param {string[]} props.selected - The selected numbers or categories
 * @param {Function} props.onNumberSelect - Callback when a number is selected
 * @param {Function} props.onCategorySelect - Callback when a category is selected
 * @param {boolean} props.canSelect - Whether selection is allowed
 * @returns {React.JSX.Element} The rendered roulette table
 */
export default function RouletteTable({
  selected,
  onNumberSelect,
  onCategorySelect,
  canSelect,
}) {
  return (
    <div id="roulette-table-cont">
      <div id="roulette-table-1-36">
        <div id="zero-cont">
          <div
            key={"0"}
            className={`roulette-number ${
              selected.includes("0") ? "selected" : ""
            }`}
            onClick={() => {
              if (canSelect) {
                onNumberSelect("0");
              }
            }}
          >
            0
          </div>
          <div
            key={"00"}
            className={`roulette-number ${
              selected.includes("00") ? "selected" : ""
            }`}
            onClick={() => {
              if (canSelect) {
                onNumberSelect("00");
              }
            }}
          >
            00
          </div>
        </div>

        {tableLayout.map((row) => (
          <div key={row.join("-")} className="roulette-row">
            {row.map((number) => (
              <div
                key={number}
                className={`roulette-number ${
                  selected.includes(number) ? "selected" : ""
                }`}
                onClick={() => {
                  if (canSelect) {
                    onNumberSelect(number);
                  }
                }}
              >
                {number}
              </div>
            ))}
          </div>
        ))}
      </div>

      <div id="roulette-table-bottom-cont">
        <div className="roulette-table-bottom-row">
          <div
            className={selected.includes("1st 12") ? "selected" : ""}
            onClick={() => {
              if (canSelect) {
                onCategorySelect("1st 12");
              }
            }}
          >
            1st 12
          </div>
          <div
            className={selected.includes("2nd 12") ? "selected" : ""}
            onClick={() => {
              if (canSelect) {
                onCategorySelect("2nd 12");
              }
            }}
          >
            2nd 12
          </div>
          <div
            className={selected.includes("3rd 12") ? "selected" : ""}
            onClick={() => {
              if (canSelect) {
                onCategorySelect("3rd 12");
              }
            }}
          >
            3rd 12
          </div>
        </div>
        <div className="roulette-table-bottom-row">
          <div
            className={selected.includes("1 to 18") ? "selected" : ""}
            onClick={() => {
              if (canSelect) {
                onCategorySelect("1 to 18");
              }
            }}
          >
            1 to 18
          </div>
          <div
            className={selected.includes("EVEN") ? "selected" : ""}
            onClick={() => {
              if (canSelect) {
                onCategorySelect("EVEN");
              }
            }}
          >
            EVEN
          </div>
          <div
            className={selected.includes("RED") ? "selected" : ""}
            onClick={() => {
              if (canSelect) {
                onCategorySelect("RED");
              }
            }}
          >
            RED
          </div>
          <div
            className={selected.includes("BLACK") ? "selected" : ""}
            onClick={() => {
              if (canSelect) {
                onCategorySelect("BLACK");
              }
            }}
          >
            BLACK
          </div>
          <div
            className={selected.includes("ODD") ? "selected" : ""}
            onClick={() => {
              if (canSelect) {
                onCategorySelect("ODD");
              }
            }}
          >
            ODD
          </div>
          <div
            className={selected.includes("19 to 36") ? "selected" : ""}
            onClick={() => {
              if (canSelect) {
                onCategorySelect("19 to 36");
              }
            }}
          >
            19 to 36
          </div>
        </div>
      </div>
    </div>
  );
}
