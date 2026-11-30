import{i as e}from"./preload-helper-BdFrVu1K.js";var t;e((()=>{t=`// Leaving children out is what makes a toggle square, and it is the form a
// toggle usually takes. There is then no text for a screen reader to announce,
// so each one needs an aria-label of its own.

import { useState } from "react";
import { ButtonToggle } from "@czi-sds/components";
import { EyeIcon, FunnelSimpleIcon } from "@phosphor-icons/react";

function App() {
  const [labels, setLabels] = useState(true);
  const [filters, setFilters] = useState(false);

  return (
    <div className="app" style={{ display: "flex", gap: "16px" }}>
      <ButtonToggle
        aria-label="Show labels"
        sdsStage={labels ? "on" : "off"}
        sdsStyle="outline"
        sdsType="primary"
        startIcon={<EyeIcon weight="bold" />}
        onClick={() => setLabels((previous) => !previous)}
      />

      <ButtonToggle
        aria-label="Show filters"
        sdsStage={filters ? "on" : "off"}
        sdsStyle="outline"
        sdsType="primary"
        startIcon={<FunnelSimpleIcon weight="bold" />}
        onClick={() => setFilters((previous) => !previous)}
      />
    </div>
  );
}

export default App;
`}))();export{t as default};