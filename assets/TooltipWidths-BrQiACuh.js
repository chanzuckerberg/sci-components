import{i as e}from"./preload-helper-BdFrVu1K.js";var t;e((()=>{t=`// width caps how far a tooltip can stretch before its text wraps. The default stops
// at 250px and centres the text; "wide" lifts the cap to 550px and switches the text
// to the left, which is what longer explanations need.

import {
  Button,
  Tooltip,
  fontBodyXs,
  getSemanticColors,
  getSpaces,
  type CommonThemeProps,
} from "@czi-sds/components";
import styled from "@emotion/styled";
import { InfoIcon } from "@phosphor-icons/react";

const LONG_TEXT =
  "Reads are aligned to the reference genome with minimap2, then filtered to remove duplicates and anything below the mapping quality threshold set for the project.";

const Stage = styled.div<CommonThemeProps>\`
  \${(props) => {
    const spaces = getSpaces(props);

    return \`
      align-items: center;
      display: flex;
      gap: \${spaces?.xxl}px;
      justify-content: center;
      min-height: 140px;
    \`;
  }}
\`;

const Labelled = styled.div<CommonThemeProps>\`
  \${fontBodyXs}

  \${(props) => {
    const semanticColors = getSemanticColors(props);
    const spaces = getSpaces(props);

    return \`
      align-items: center;
      color: \${semanticColors?.base?.textSecondary};
      display: flex;
      flex-direction: column;
      gap: \${spaces?.xs}px;
    \`;
  }}
\`;

function App() {
  return (
    <div className="app">
      <Stage>
        <Labelled>
          <Tooltip placement="top" title="Aligned with minimap2">
            <Button
              aria-label="About alignment"
              sdsStyle="minimal"
              sdsType="secondary"
            >
              <InfoIcon weight="bold" />
            </Button>
          </Tooltip>
          Default width
        </Labelled>

        <Labelled>
          <Tooltip placement="top" title={LONG_TEXT} width="wide">
            <Button
              aria-label="About the alignment pipeline"
              sdsStyle="minimal"
              sdsType="secondary"
            >
              <InfoIcon weight="bold" />
            </Button>
          </Tooltip>
          Wide
        </Labelled>
      </Stage>
    </div>
  );
}

export default App;
`}))();export{t as default};