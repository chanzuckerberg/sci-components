# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [3.2.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@3.2.0...@czi-sds/data-viz@3.2.1) (2026-12-01)

### Bug Fixes

- **icons:** make @czi-sds/icons and @czi-sds/components build under Turbopack ([#1240](https://github.com/chanzuckerberg/sci-components/issues/1240)) ([bdc4c11](https://github.com/chanzuckerberg/sci-components/commit/bdc4c111c1508b091e7c04b77bd4844f4553c2c9)), closes [#1219](https://github.com/chanzuckerberg/sci-components/issues/1219)
- **Legend:** open the overflow menu from StackedBarChart, fix anchoring and scroll lock ([#1239](https://github.com/chanzuckerberg/sci-components/issues/1239)) ([9c2a2bf](https://github.com/chanzuckerberg/sci-components/commit/9c2a2bf237992812e94a9a96dab69ef952f33af5))

# [3.2.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@3.1.0...@czi-sds/data-viz@3.2.0) (2026-11-30)

### Features

- **icons:** refactor internal icons to use the new phosphor icons ([#1232](https://github.com/chanzuckerberg/sci-components/issues/1232)) ([4a028b7](https://github.com/chanzuckerberg/sci-components/commit/4a028b771ea07b8f413d5b5f2279a10de1f00b7b))

# [3.1.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@3.0.0...@czi-sds/data-viz@3.1.0) (2026-11-02)

### Bug Fixes

- Remove MUI Icons as a dependency ([#1230](https://github.com/chanzuckerberg/sci-components/issues/1230)) ([8b1b3a3](https://github.com/chanzuckerberg/sci-components/commit/8b1b3a3aa30b8ac2f4a2830906b99e87262c50ea))

### Features

- **genome track:** adding new GenomeTrack component ([#1194](https://github.com/chanzuckerberg/sci-components/issues/1194)) ([6bb7f40](https://github.com/chanzuckerberg/sci-components/commit/6bb7f408aed09030a16212c5507d572fc35448b9)), closes [#333333](https://github.com/chanzuckerberg/sci-components/issues/333333) [#000000](https://github.com/chanzuckerberg/sci-components/issues/000000) [#f3f3f3](https://github.com/chanzuckerberg/sci-components/issues/f3f3f3)

# [3.0.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@2.5.1...@czi-sds/data-viz@3.0.0) (2026-10-28)

- feat(Tag)!: rework Tag and Chip to the new design (#1220) ([ee85976](https://github.com/chanzuckerberg/sci-components/commit/ee8597686e2359152cda35c9a3c3a3c0a9c9e16a)), closes [#1220](https://github.com/chanzuckerberg/sci-components/issues/1220)

### Features

- Stacked bar chart updates ([#1219](https://github.com/chanzuckerberg/sci-components/issues/1219)) ([f42b229](https://github.com/chanzuckerberg/sci-components/commit/f42b22940f361d9819a3945e14ffd0de19d1417d))

### BREAKING CHANGES

- Tag's API changed (sdsStyle solid/outline, size small/medium; sdsType, sdsSize,
  hover and square/rounded removed). The old component is exported as the deprecated TagLegacy.
  TagFilter is removed by clicking anywhere on the chip and is a single tab stop.
  @phosphor-icons/react is now a peer dependency of @czi-sds/components.

- fix(chip): fix storybook stories

- fix(snapshots): update test snapshots

- fix(tag): fix code review feedback

- fix(mcp): update mcp resources

- fix(tag): fix test failings

## [2.5.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@2.5.0...@czi-sds/data-viz@2.5.1) (2026-09-27)

### Bug Fixes

- **proteinstructureviewer:** add SequenceViewerHeight Prop ([#1209](https://github.com/chanzuckerberg/sci-components/issues/1209)) ([3256c82](https://github.com/chanzuckerberg/sci-components/commit/3256c82cbdeea99d7eea5ad14b2878f7d6c9b348))

# [2.5.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@2.4.3...@czi-sds/data-viz@2.5.0) (2026-09-25)

### Features

- **proteinstructureviewer:** headless scene API and structure image rendering ([df7ba67](https://github.com/chanzuckerberg/sci-components/commit/df7ba67d0e73deb129e46967496c8f4f368c7fa1))
- **proteinstructureviewer:** plugin lifecycle, external scene mode and capture hooks ([7dba2cc](https://github.com/chanzuckerberg/sci-components/commit/7dba2ccbeabe388a6908c569da608e20a4f2258d))
- **proteinstructureviewer:** representation, highlights, colorBy, pLDDT gaps and camera props ([2b1e2ad](https://github.com/chanzuckerberg/sci-components/commit/2b1e2ad3e8d26c8bfabbd2ec9819d3f7114eb427))

## [2.4.3](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@2.4.2...@czi-sds/data-viz@2.4.3) (2026-09-25)

### Bug Fixes

- **proteinstructureviewer:** fix Camera Zooming on Selection ([a227421](https://github.com/chanzuckerberg/sci-components/commit/a227421e5f5c2cf89261cbd9f1e9bd495b9a92ce))

## [2.4.2](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@2.4.1...@czi-sds/data-viz@2.4.2) (2026-09-18)

### Bug Fixes

- **proteinstructureviewer:** fix styles ([#1199](https://github.com/chanzuckerberg/sci-components/issues/1199)) ([669c879](https://github.com/chanzuckerberg/sci-components/commit/669c8794685bcc53f8f39898803155218660c2e7))

## [2.4.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@2.4.0...@czi-sds/data-viz@2.4.1) (2026-09-18)

### Bug Fixes

- **data-viz:** force residue tooltip text color inline ([#1196](https://github.com/chanzuckerberg/sci-components/issues/1196)) ([f6c0bcd](https://github.com/chanzuckerberg/sci-components/commit/f6c0bcdc02463b3bfd83cb96973902eacf5b2abe))
- declare sideEffects on components and data-viz ([#1195](https://github.com/chanzuckerberg/sci-components/issues/1195)) ([e441206](https://github.com/chanzuckerberg/sci-components/commit/e4412064d02d9cd11fdd8325ba3171dccecbe350)), closes [#1193](https://github.com/chanzuckerberg/sci-components/issues/1193)
- **proteinstructureviewer:** fix button styles ([#1197](https://github.com/chanzuckerberg/sci-components/issues/1197)) ([68b725f](https://github.com/chanzuckerberg/sci-components/commit/68b725f732b3e4b0fb86b7469c0e2224dda5547b))

# [2.4.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@2.3.0...@czi-sds/data-viz@2.4.0) (2026-09-17)

### Features

- data viz subpath exports ([#1193](https://github.com/chanzuckerberg/sci-components/issues/1193)) ([621e827](https://github.com/chanzuckerberg/sci-components/commit/621e8276d7ce0df5006c690e4ed3684a0c8b950b))

# [2.3.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@2.1.1...@czi-sds/data-viz@2.3.0) (2026-09-17)

### Bug Fixes

- **proteinstructureviewer:** synchronize chain selection and hover effects ([991c0cd](https://github.com/chanzuckerberg/sci-components/commit/991c0cdf6ab0dbd0aaed44eb1680ffcf0d836d53))

### Features

- **proteinstructureviewer:** add PDBx and mmCIF support ([18de9cc](https://github.com/chanzuckerberg/sci-components/commit/18de9cc6bb8229eb115413c076804f146fbae9d7))
- **ProteinStructureViewer:** Improve multi chain support + Ligands and IONs ([#1188](https://github.com/chanzuckerberg/sci-components/issues/1188)) ([9744389](https://github.com/chanzuckerberg/sci-components/commit/9744389aa0839d5a1d5963936207fe7c4639d3e9))

# [2.2.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@2.1.1...@czi-sds/data-viz@2.2.0) (2026-09-15)

### Features

- **ProteinStructureViewer:** Improve multi chain support + Ligands and IONs ([#1188](https://github.com/chanzuckerberg/sci-components/issues/1188)) ([9744389](https://github.com/chanzuckerberg/sci-components/commit/9744389aa0839d5a1d5963936207fe7c4639d3e9))

## [2.1.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@2.1.0...@czi-sds/data-viz@2.1.1) (2026-09-09)

### Bug Fixes

- **ProteinStructureViewer:** improve protein structure viewer ([#1186](https://github.com/chanzuckerberg/sci-components/issues/1186)) ([189bfa0](https://github.com/chanzuckerberg/sci-components/commit/189bfa043faf3dc9c482d68ecaacc3f31e429ab6))

# [2.1.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@2.0.0...@czi-sds/data-viz@2.1.0) (2026-09-08)

### Bug Fixes

- **StructureViewer:** make the sequence panel and residue callbacks work for a complex ([#1180](https://github.com/chanzuckerberg/sci-components/issues/1180)) ([312cd29](https://github.com/chanzuckerberg/sci-components/commit/312cd299138f83b1d960f668f06b38b21aa3372d))

### Features

- **StructureViewer:** MolStar component ([#1177](https://github.com/chanzuckerberg/sci-components/issues/1177)) ([c321878](https://github.com/chanzuckerberg/sci-components/commit/c3218785f1b8db5d9edc1597709051fd05505fcc))

# [2.0.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.20.0...@czi-sds/data-viz@2.0.0) (2026-08-19)

### Features

- **docs:** pull Zeroheight docs into Storybook ([#1166](https://github.com/chanzuckerberg/sci-components/issues/1166)) ([bbe0a17](https://github.com/chanzuckerberg/sci-components/commit/bbe0a1761267445acdd213c53e9406b371be535a))
- **release:** release data-viz 1.0.0 ([#1158](https://github.com/chanzuckerberg/sci-components/issues/1158)) ([9ffc0fd](https://github.com/chanzuckerberg/sci-components/commit/9ffc0fda1b5a450caa13444bd87987fa8aab1802))

### BREAKING CHANGES

- **release:** @czi-sds/components@^24.0.0 is now a required peer dependency of @czi-sds/data-viz; @emotion/css, @emotion/react, and @mui/icons-material are no longer peer dependencies.

## [1.0.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@1.0.0...@czi-sds/data-viz@1.0.1) (2026-07-22)

**Note:** Version bump only for package @czi-sds/data-viz

# [1.0.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.21.0...@czi-sds/data-viz@1.0.0) (2026-07-22)

**Note:** Graduates @czi-sds/data-viz to 1.0.0. Identical in content to 0.21.0, which shipped the breaking peer dependency change below.

# [0.21.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.20.1...@czi-sds/data-viz@0.21.0) (2026-07-22)

### Features

- **release:** release data-viz 1.0.0 ([#1158](https://github.com/chanzuckerberg/sci-components/issues/1158)) ([9ffc0fd](https://github.com/chanzuckerberg/sci-components/commit/9ffc0fda1b5a450caa13444bd87987fa8aab1802))

### BREAKING CHANGES

- **release:** @czi-sds/components@^24.0.0 is now a required peer dependency of @czi-sds/data-viz; @emotion/css, @emotion/react, and @mui/icons-material are no longer peer dependencies.

## [0.20.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.20.0...@czi-sds/data-viz@0.20.1) (2026-07-22)

**Note:** Version bump only for package @czi-sds/data-viz

# [0.20.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.19.0...@czi-sds/data-viz@0.20.0) (2026-07-20)

### Features

- **release:** release ([#1149](https://github.com/chanzuckerberg/sci-components/issues/1149)) ([7977726](https://github.com/chanzuckerberg/sci-components/commit/797772606829a4421e77cfb2e25c815962154509))

# [0.19.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.18.0...@czi-sds/data-viz@0.19.0) (2026-07-18)

### Features

- **data-viz:** Improve stacked bar chart animation logic ([#1145](https://github.com/chanzuckerberg/sci-components/issues/1145)) ([d55ceac](https://github.com/chanzuckerberg/sci-components/commit/d55ceacb9163a1151b221f3984619128fe8de659))
- MUI upgrade v5 => v7 => v9 ([#1138](https://github.com/chanzuckerberg/sci-components/issues/1138)) ([88600a8](https://github.com/chanzuckerberg/sci-components/commit/88600a80e7cf8bbd5cb2dd32e28bb7cd2529ab5d))

# [0.18.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.17.2...@czi-sds/data-viz@0.18.0) (2026-06-08)

### Features

- add Emotion babel plugin to Rollup build (Vite support) ([#1109](https://github.com/chanzuckerberg/sci-components/issues/1109)) ([6b3d55c](https://github.com/chanzuckerberg/sci-components/commit/6b3d55c1503d0df1b0d37b1e60045938a79196aa))
- bump MUI peer dep minimums for React 19 support ([#1133](https://github.com/chanzuckerberg/sci-components/issues/1133)) ([49b3b9a](https://github.com/chanzuckerberg/sci-components/commit/49b3b9a0f3ec7787cfb1cdbd299602debb07c4c2))

## [0.17.2](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.17.1...@czi-sds/data-viz@0.17.2) (2026-02-03)

**Note:** Version bump only for package @czi-sds/data-viz

## [0.17.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.17.0...@czi-sds/data-viz@0.17.1) (2026-01-28)

**Note:** Version bump only for package @czi-sds/data-viz

# [0.17.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.16.2...@czi-sds/data-viz@0.17.0) (2026-01-21)

### Features

- **icons:** Add CxG icons to SDS ([#1080](https://github.com/chanzuckerberg/sci-components/issues/1080)) ([cd91e3c](https://github.com/chanzuckerberg/sci-components/commit/cd91e3c15ae8828929a118ca90adad2f5bc7b153))

## [0.16.2](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.16.1...@czi-sds/data-viz@0.16.2) (2025-12-12)

### Bug Fixes

- **tags:** fixed tags spacing style in different sds components ([#1071](https://github.com/chanzuckerberg/sci-components/issues/1071)) ([ca0e068](https://github.com/chanzuckerberg/sci-components/commit/ca0e068bdc4aaeb3d724a3b4c251f1714018f91f))

## [0.16.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.16.0...@czi-sds/data-viz@0.16.1) (2025-12-12)

**Note:** Version bump only for package @czi-sds/data-viz

# [0.16.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.15.0...@czi-sds/data-viz@0.16.0) (2025-11-26)

### Features

- **StackedBarChart:** add mouse event handlers for segments and legend items ([#1059](https://github.com/chanzuckerberg/sci-components/issues/1059)) ([5c4ec79](https://github.com/chanzuckerberg/sci-components/commit/5c4ec79e965bd27defa0b184687a0cd78d7b363a))

# [0.15.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.14.3...@czi-sds/data-viz@0.15.0) (2025-11-21)

### Features

- **spaces:** introduced a new spaces.xxxl variable ([#1055](https://github.com/chanzuckerberg/sci-components/issues/1055)) ([612a055](https://github.com/chanzuckerberg/sci-components/commit/612a055cbdbdf81bd904df8261a34102b4bd5589))

### BREAKING CHANGES

- **spaces:** Teams are required to replace the old spaces.xxl with the new spaces.xxxl variable

- fix(heatmap): removed snapshots for the heatmaop component

## [0.14.3](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.14.2...@czi-sds/data-viz@0.14.3) (2025-11-13)

### Bug Fixes

- **stackedbarchart:** fix not showing tooltips on hidden bar segments ([#1050](https://github.com/chanzuckerberg/sci-components/issues/1050)) ([e90318e](https://github.com/chanzuckerberg/sci-components/commit/e90318eac0a7d82de959816b3d130584aa1fe0b8))

## [0.14.2](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.14.1...@czi-sds/data-viz@0.14.2) (2025-11-13)

### Bug Fixes

- **StackedBarChart:** Fix typo in stacked bar chart ([#1048](https://github.com/chanzuckerberg/sci-components/issues/1048)) ([309fbfa](https://github.com/chanzuckerberg/sci-components/commit/309fbfa837dfbe1d7901f2055f88216ee22dbfac))

## [0.14.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.14.0...@czi-sds/data-viz@0.14.1) (2025-11-13)

### Bug Fixes

- **StackedBarChart:** Fix stacked bar chart ([#1046](https://github.com/chanzuckerberg/sci-components/issues/1046)) ([532d83d](https://github.com/chanzuckerberg/sci-components/commit/532d83d704192d233f1611ef7516b7f26c1c124c))

# [0.14.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.13.1...@czi-sds/data-viz@0.14.0) (2025-11-10)

### Features

- **StackedBarChart:** implement bar chart in codebase ([#1042](https://github.com/chanzuckerberg/sci-components/issues/1042)) ([bc6078d](https://github.com/chanzuckerberg/sci-components/commit/bc6078d2b3185a8fea305935de43b4583d941f9a))

## [0.13.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.13.0...@czi-sds/data-viz@0.13.1) (2025-10-07)

### Bug Fixes

- **storybook:** upgrade to Storybook v9 ([#1011](https://github.com/chanzuckerberg/sci-components/issues/1011)) ([949f132](https://github.com/chanzuckerberg/sci-components/commit/949f13293332f9be2f8c8492018c163c701ae552))

# [0.13.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.12.0...@czi-sds/data-viz@0.13.0) (2025-10-02)

### Features

- **icons:** new icons ([#1014](https://github.com/chanzuckerberg/sci-components/issues/1014)) ([f2ad5dd](https://github.com/chanzuckerberg/sci-components/commit/f2ad5dd8e131ae5537f98569761fa1b91e639708))

# [0.12.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.11.6...@czi-sds/data-viz@0.12.0) (2025-08-18)

### Features

- implement SDS polish changes ([#985](https://github.com/chanzuckerberg/sci-components/issues/985)) ([6fd0caf](https://github.com/chanzuckerberg/sci-components/commit/6fd0caf01a8aae38a7dd0a4ec8dae20be649e9f0)), closes [#6c6c6](https://github.com/chanzuckerberg/sci-components/issues/6c6c6) [#7a7a7](https://github.com/chanzuckerberg/sci-components/issues/7a7a7)
- SDS MCP Server ([#987](https://github.com/chanzuckerberg/sci-components/issues/987)) ([414d0a9](https://github.com/chanzuckerberg/sci-components/commit/414d0a9c69c07517b903e5e9cbd5f6c16a632401))

## [0.11.6](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.11.5...@czi-sds/data-viz@0.11.6) (2025-07-28)

**Note:** Version bump only for package @czi-sds/data-viz

## [0.11.5](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.11.4...@czi-sds/data-viz@0.11.5) (2025-04-03)

**Note:** Version bump only for package @czi-sds/data-viz

## [0.11.4](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.11.3...@czi-sds/data-viz@0.11.4) (2025-03-27)

**Note:** Version bump only for package @czi-sds/data-viz

## [0.11.3](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.11.2...@czi-sds/data-viz@0.11.3) (2025-03-24)

### Bug Fixes

- **NavHeader, NavFooter:** VCP dark mode changes ([#941](https://github.com/chanzuckerberg/sci-components/issues/941)) ([5f55b95](https://github.com/chanzuckerberg/sci-components/commit/5f55b9519626429b6fe3c0c1fde3d3b81697966e))

## [0.11.2](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.11.1...@czi-sds/data-viz@0.11.2) (2025-02-19)

**Note:** Version bump only for package @czi-sds/data-viz

## [0.11.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.11.0...@czi-sds/data-viz@0.11.1) (2025-01-09)

**Note:** Version bump only for package @czi-sds/data-viz

# [0.11.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.10.5...@czi-sds/data-viz@0.11.0) (2024-12-18)

### Bug Fixes

- **panel:** fix circular dependency error ([d818901](https://github.com/chanzuckerberg/sci-components/commit/d8189012762c0e2c32325e29813a25f1faf9e55f))

### Features

- **InputCheckbox:** refactor `InputCheckbox` and `InputRadio` ([#904](https://github.com/chanzuckerberg/sci-components/issues/904)) ([74fec41](https://github.com/chanzuckerberg/sci-components/commit/74fec4189426782661f28e56bd77a3f912a5cdd1))

## [0.10.5](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.10.4...@czi-sds/data-viz@0.10.5) (2024-12-04)

**Note:** Version bump only for package @czi-sds/data-viz

## [0.10.4](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.10.3...@czi-sds/data-viz@0.10.4) (2024-11-27)

**Note:** Version bump only for package @czi-sds/data-viz

## [0.10.3](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.10.2...@czi-sds/data-viz@0.10.3) (2024-10-30)

**Note:** Version bump only for package @czi-sds/data-viz

## [0.10.2](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.10.1...@czi-sds/data-viz@0.10.2) (2024-10-16)

**Note:** Version bump only for package @czi-sds/data-viz

## [0.10.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.10.0...@czi-sds/data-viz@0.10.1) (2024-09-07)

### Bug Fixes

- **swc:** upgrade storybook to v8 and migrate to SWC from babel ([#841](https://github.com/chanzuckerberg/sci-components/issues/841)) ([bcab32f](https://github.com/chanzuckerberg/sci-components/commit/bcab32f178dfbbf1660fddb42fa546abc75bab12))

# [0.10.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.9.2...@czi-sds/data-viz@0.10.0) (2024-08-27)

### Features

- **dark mode:** Implementation ([#815](https://github.com/chanzuckerberg/sci-components/issues/815)) ([252c86c](https://github.com/chanzuckerberg/sci-components/commit/252c86cbffa7c38b901ac501be5ef72d9998bb45))

### BREAKING CHANGES

- **dark mode:** Style varibales have changed

- fix(dark mode): fix component styles

- refactor(dark mode): apply final changes for the dark mode colors and variable names

- refactor(heatmap): fix heatmap styles in dark mode + fix storybook badges

- refactor(dropdown): fix code block background color

- refactor(heatmap): fix sidebar and header backgrounds

- fix(dark mode): fix gray colors, accordion bg, button styles, complexfilter

- refactor(darkmode): apply design review changes on dark mode implementation

- fix(icons): fix new icons sizes

- fix(tests): fix linter errors and build process

- fix(dropdownmenu): fix a11y color contrast error

- fix(inputsearch): fix focus-within border color

- feat(button): add isAllCaps prop to all button variants

- fix(storybook): fix preview.js file

- fix(inputdropdown): fix label color on open state

## [0.9.2](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.8.0...@czi-sds/data-viz@0.9.2) (2024-08-08)

**Note:** Version bump only for package @czi-sds/data-viz

## [0.9.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.8.0...@czi-sds/data-viz@0.9.1) (2024-07-12)

**Note:** Version bump only for package @czi-sds/data-viz

# [0.9.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.7.0...@czi-sds/data-viz@0.9.0) (2024-06-17)

### Features

- **Button:** figma refactor button ([#761](https://github.com/chanzuckerberg/sci-components/issues/761)) ([199bc4c](https://github.com/chanzuckerberg/sci-components/commit/199bc4c03f7366e0e6bff79575bc727708f9ac57))

# [0.8.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.7.0...@czi-sds/data-viz@0.8.0) (2024-05-01)

### Features

- **Button:** figma refactor button ([#761](https://github.com/chanzuckerberg/sci-components/issues/761)) ([199bc4c](https://github.com/chanzuckerberg/sci-components/commit/199bc4c03f7366e0e6bff79575bc727708f9ac57))

# [0.7.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.6.0...@czi-sds/data-viz@0.7.0) (2024-04-11)

### Features

- Controlled InputToggle ([#760](https://github.com/chanzuckerberg/sci-components/issues/760)) ([3f79600](https://github.com/chanzuckerberg/sci-components/commit/3f7960086d369cf505f42838553561c10ad50593))
- **theme:** Update design tokens and defaultTheme ([#748](https://github.com/chanzuckerberg/sci-components/issues/748)) ([c86af1d](https://github.com/chanzuckerberg/sci-components/commit/c86af1da3cd2fedf68e5ece961338980d97d5bf7))

### BREAKING CHANGES

- **theme:** All SDS Icon names have been converted from camelCase to PascalCase. Some Icon
  names has changed and the full list will be available on the migration documentation

- fix(icons): add xml schema to svg icons + Add ExcludedControls to all stories

- fix(icons): fix case-sensitive icon names

- feat(link): add fontWeight prop to the link component

- fix(inputcheckbox): fix checkbox icon

- fix(inputcheckbox): fix icon fill

- fix(checkbox): fix fill

- fix(table): fix table demo

fix navigationJumpTo demo

- fix(refactor): fix code review bugs

- chore(snapshots): update test snapshots

- refactor(stories): organize storybook files and breakdown large stories into smaller files

- fix(components): fix design review bugs in all components

- fix(a11y): fix a11y errors

- fix(linter): fix lint errors

- refactor(cellbasic): exclude new props form non-default stories

- refactor(colors): show semantic names in color component

- fix(borders): change borders semantic names

- fix(autocomplete): fix Autocomplete section titles + tagFilter deleteIcon size

- refactor(tag): add sdsSize to tag and fix Dialog close button styles

- fix(tag): fix icon sizes in the storybook default demo

- feat(icon): add IconCubeSmall

- fix(cube icon): fix icon fill

- fix(filtertag): fix onDelete

- fix(filtertag): fix a11y errors

- fix(tagfilter): update test snapshots

# [0.6.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.5.0...@czi-sds/data-viz@0.6.0) (2024-02-15)

### Features

- **heatmap:** Base Heatmap Built ([#737](https://github.com/chanzuckerberg/sci-components/issues/737)) ([90bab28](https://github.com/chanzuckerberg/sci-components/commit/90bab2809d560e5d8835b97f89a4f421c85ebed3))

# [0.5.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.4.2...@czi-sds/data-viz@0.5.0) (2024-02-15)

### Features

- **icons:** adds hub icons ([#525](https://github.com/chanzuckerberg/sci-components/issues/525)) ([3fc888b](https://github.com/chanzuckerberg/sci-components/commit/3fc888b80f526adc38359eee7792fac133fa1944)), closes [#458](https://github.com/chanzuckerberg/sci-components/issues/458)

## [0.4.2](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.4.0...@czi-sds/data-viz@0.4.2) (2024-01-10)

**Note:** Version bump only for package @czi-sds/data-viz

## [0.4.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.4.0...@czi-sds/data-viz@0.4.1) (2023-12-13)

**Note:** Version bump only for package @czi-sds/data-viz

# [0.4.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.3.5...@czi-sds/data-viz@0.4.0) (2023-09-06)

### chore

- **release:** Merge changes from prod to main ([#585](https://github.com/chanzuckerberg/sci-components/issues/585)) ([74d464f](https://github.com/chanzuckerberg/sci-components/commit/74d464f9a543e1b8f8b2e9e477acc742710258f3))

### BREAKING CHANGES

- **release:** Testing breaking changes workflow with new release structure

- Publish

* @czi-sds/components@16.0.0

- fix(release): debugg release workflow
- **release:** Test

- Publish

* @czi-sds/components@17.0.0

- fix(debug): debug

- fix(debug): debug

- fix(debug): debug

- fix(debug): debug

- fix(debug): debug

- fix(debug): debug

- fix(debug): debug

- fix(debug): debug

- fix(debug): debug

- fix(debug): debug

- fix(debug): debug

- fix(slack): fix slack workflow's condition
- **release:** test slack workflow with the new release structure

- fix(slack): fix slack workflow

fix the workflow condition

- **release:** This is only to test the new release structure

- fix(d): d

- fix(workflows): update GitHub workflows

Update and optimize all GitHub workflows to the latest versions of actions

- **release:** Test slack web hook

- fix(github): fix github release workflow

- fix(comments): add comments to all yaml files

- fix(slack): change Slack Web Hook Url
- **release:** This is only for test purposes

- fix(slack): change slack action config
- **release:** This is only for testing purposes.

- fix(github): move slack config file to config directory to avoid github errors
- **release:** This is only for testing purposes!

- fix(slack): revert to Default config
- **release:** This is only for testing purposes.

- fix(config): copy slack config file in the Workflows directory
- **release:** This is only for testing purposes!

- fix(slack): fix config directory
- **release:** This is for testing purposes only!

- fix(actions): add a tip on pull request body to help with stucked checks

## [0.3.5](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.3.4...@czi-sds/data-viz@0.3.5) (2023-09-06)

### Bug Fixes

- **release:** fix workflow JOb to wait for the previous step ([07cc8e1](https://github.com/chanzuckerberg/sci-components/commit/07cc8e1f10314e47ec4778e20b6e0716ad906964))

## [0.3.4](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.3.3...@czi-sds/data-viz@0.3.4) (2023-09-06)

### Bug Fixes

- **github:** add GitHub release Jobs to the release workflow ([57940f8](https://github.com/chanzuckerberg/sci-components/commit/57940f8074bb459b91a198b4b87ad73ed4c85573))

## [0.1.2](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/data-viz@0.1.1...@czi-sds/data-viz@0.1.2) (2023-04-26)

**Note:** Version bump only for package @czi-sds/data-viz
