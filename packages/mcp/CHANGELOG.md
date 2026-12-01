# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [0.23.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/mcp@0.23.0...@czi-sds/mcp@0.23.1) (2026-12-01)

### Bug Fixes

- **icons:** make @czi-sds/icons and @czi-sds/components build under Turbopack ([#1240](https://github.com/chanzuckerberg/sci-components/issues/1240)) ([bdc4c11](https://github.com/chanzuckerberg/sci-components/commit/bdc4c111c1508b091e7c04b77bd4844f4553c2c9)), closes [#1219](https://github.com/chanzuckerberg/sci-components/issues/1219)
- **Legend:** open the overflow menu from StackedBarChart, fix anchoring and scroll lock ([#1239](https://github.com/chanzuckerberg/sci-components/issues/1239)) ([9c2a2bf](https://github.com/chanzuckerberg/sci-components/commit/9c2a2bf237992812e94a9a96dab69ef952f33af5))

# [0.23.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/mcp@0.22.0...@czi-sds/mcp@0.23.0) (2026-11-30)

### Features

- **icons:** refactor internal icons to use the new phosphor icons ([#1232](https://github.com/chanzuckerberg/sci-components/issues/1232)) ([4a028b7](https://github.com/chanzuckerberg/sci-components/commit/4a028b771ea07b8f413d5b5f2279a10de1f00b7b))

# [0.22.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/mcp@0.21.0...@czi-sds/mcp@0.22.0) (2026-11-02)

### Features

- **genome track:** adding new GenomeTrack component ([#1194](https://github.com/chanzuckerberg/sci-components/issues/1194)) ([6bb7f40](https://github.com/chanzuckerberg/sci-components/commit/6bb7f408aed09030a16212c5507d572fc35448b9)), closes [#333333](https://github.com/chanzuckerberg/sci-components/issues/333333) [#000000](https://github.com/chanzuckerberg/sci-components/issues/000000) [#f3f3f3](https://github.com/chanzuckerberg/sci-components/issues/f3f3f3)

# [0.21.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/mcp@0.20.2...@czi-sds/mcp@0.21.0) (2026-10-28)

- feat(Tag)!: rework Tag and Chip to the new design (#1220) ([ee85976](https://github.com/chanzuckerberg/sci-components/commit/ee8597686e2359152cda35c9a3c3a3c0a9c9e16a)), closes [#1220](https://github.com/chanzuckerberg/sci-components/issues/1220)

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

## [0.20.2](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/mcp@0.20.1...@czi-sds/mcp@0.20.2) (2026-09-25)

**Note:** Version bump only for package @czi-sds/mcp

## [0.20.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/mcp@0.20.0...@czi-sds/mcp@0.20.1) (2026-09-25)

### Bug Fixes

- **proteinstructureviewer:** fix Camera Zooming on Selection ([a227421](https://github.com/chanzuckerberg/sci-components/commit/a227421e5f5c2cf89261cbd9f1e9bd495b9a92ce))

# [0.20.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/mcp@0.18.1...@czi-sds/mcp@0.20.0) (2026-09-17)

### Bug Fixes

- **proteinstructureviewer:** synchronize chain selection and hover effects ([991c0cd](https://github.com/chanzuckerberg/sci-components/commit/991c0cdf6ab0dbd0aaed44eb1680ffcf0d836d53))

### Features

- **ProteinStructureViewer:** Improve multi chain support + Ligands and IONs ([#1188](https://github.com/chanzuckerberg/sci-components/issues/1188)) ([9744389](https://github.com/chanzuckerberg/sci-components/commit/9744389aa0839d5a1d5963936207fe7c4639d3e9))

# [0.19.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/mcp@0.18.1...@czi-sds/mcp@0.19.0) (2026-09-15)

### Features

- **ProteinStructureViewer:** Improve multi chain support + Ligands and IONs ([#1188](https://github.com/chanzuckerberg/sci-components/issues/1188)) ([9744389](https://github.com/chanzuckerberg/sci-components/commit/9744389aa0839d5a1d5963936207fe7c4639d3e9))

## [0.18.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/mcp@0.18.0...@czi-sds/mcp@0.18.1) (2026-09-09)

### Bug Fixes

- **ProteinStructureViewer:** improve protein structure viewer ([#1186](https://github.com/chanzuckerberg/sci-components/issues/1186)) ([189bfa0](https://github.com/chanzuckerberg/sci-components/commit/189bfa043faf3dc9c482d68ecaacc3f31e429ab6))

# [0.18.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/mcp@0.17.0...@czi-sds/mcp@0.18.0) (2026-09-08)

### Bug Fixes

- **StructureViewer:** make the sequence panel and residue callbacks work for a complex ([#1180](https://github.com/chanzuckerberg/sci-components/issues/1180)) ([312cd29](https://github.com/chanzuckerberg/sci-components/commit/312cd299138f83b1d960f668f06b38b21aa3372d))

### Features

- **StructureViewer:** MolStar component ([#1177](https://github.com/chanzuckerberg/sci-components/issues/1177)) ([c321878](https://github.com/chanzuckerberg/sci-components/commit/c3218785f1b8db5d9edc1597709051fd05505fcc))

# [0.17.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/mcp@0.16.0...@czi-sds/mcp@0.17.0) (2026-08-19)

### Features

- **docs:** pull Zeroheight docs into Storybook ([#1166](https://github.com/chanzuckerberg/sci-components/issues/1166)) ([bbe0a17](https://github.com/chanzuckerberg/sci-components/commit/bbe0a1761267445acdd213c53e9406b371be535a))

# [0.16.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/mcp@0.15.0...@czi-sds/mcp@0.16.0) (2026-07-18)

### Features

- MUI upgrade v5 => v7 => v9 ([#1138](https://github.com/chanzuckerberg/sci-components/issues/1138)) ([88600a8](https://github.com/chanzuckerberg/sci-components/commit/88600a80e7cf8bbd5cb2dd32e28bb7cd2529ab5d))

# [0.15.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/mcp@0.14.0...@czi-sds/mcp@0.15.0) (2026-02-23)

### Features

- **precomposedtable:** added column filtering ([#1099](https://github.com/chanzuckerberg/sci-components/issues/1099)) ([eb54c15](https://github.com/chanzuckerberg/sci-components/commit/eb54c1570c4c0e6169bee93c71eed2c8370048b9))

# [0.14.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/mcp@0.13.0...@czi-sds/mcp@0.14.0) (2026-02-14)

### Features

- **popover:** added a new Popover component to SDS ([#1092](https://github.com/chanzuckerberg/sci-components/issues/1092)) ([5a10800](https://github.com/chanzuckerberg/sci-components/commit/5a1080014512bd02209d42c8caef308f26283b03))

# [0.13.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/mcp@0.12.2...@czi-sds/mcp@0.13.0) (2026-02-09)

### Features

- Precomposed table based on Tanstack table ([#984](https://github.com/chanzuckerberg/sci-components/issues/984)) ([a8fa8bd](https://github.com/chanzuckerberg/sci-components/commit/a8fa8bdc035db225052811572147f6d26e8f38f5))

## [0.12.2](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/mcp@0.12.1...@czi-sds/mcp@0.12.2) (2026-02-03)

**Note:** Version bump only for package @czi-sds/mcp

## [0.12.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/mcp@0.12.0...@czi-sds/mcp@0.12.1) (2026-01-28)

**Note:** Version bump only for package @czi-sds/mcp

# [0.12.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/mcp@0.11.2...@czi-sds/mcp@0.12.0) (2026-01-21)

### Features

- **icons:** Add CxG icons to SDS ([#1080](https://github.com/chanzuckerberg/sci-components/issues/1080)) ([cd91e3c](https://github.com/chanzuckerberg/sci-components/commit/cd91e3c15ae8828929a118ca90adad2f5bc7b153))

## [0.11.2](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/mcp@0.11.1...@czi-sds/mcp@0.11.2) (2025-12-12)

### Bug Fixes

- **version:** version fix ([deea613](https://github.com/chanzuckerberg/sci-components/commit/deea6132cd5b64a4ffec924efed99296bd12f22c))

## [0.11.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/mcp@0.11.0...@czi-sds/mcp@0.11.1) (2025-12-12)

**Note:** Version bump only for package @czi-sds/mcp

# [0.11.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/mcp@0.10.0...@czi-sds/mcp@0.11.0) (2025-11-21)

### Features

- **navigationhedaer:** added new onDrawerStyleNavItemHover prop to the NavigationHeader ([#1057](https://github.com/chanzuckerberg/sci-components/issues/1057)) ([6675716](https://github.com/chanzuckerberg/sci-components/commit/6675716ec722a5e50c4a7626f5b9dbe79d2caa5d))

# [0.10.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/mcp@0.9.2...@czi-sds/mcp@0.10.0) (2025-11-21)

### Features

- **spaces:** introduced a new spaces.xxxl variable ([#1055](https://github.com/chanzuckerberg/sci-components/issues/1055)) ([612a055](https://github.com/chanzuckerberg/sci-components/commit/612a055cbdbdf81bd904df8261a34102b4bd5589))

### BREAKING CHANGES

- **spaces:** Teams are required to replace the old spaces.xxl with the new spaces.xxxl variable

- fix(heatmap): removed snapshots for the heatmaop component

## [0.9.2](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/mcp@0.9.1...@czi-sds/mcp@0.9.2) (2025-11-13)

### Bug Fixes

- **StackedBarChart:** Fix typo in stacked bar chart ([#1048](https://github.com/chanzuckerberg/sci-components/issues/1048)) ([309fbfa](https://github.com/chanzuckerberg/sci-components/commit/309fbfa837dfbe1d7901f2055f88216ee22dbfac))

## [0.9.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/mcp@0.9.0...@czi-sds/mcp@0.9.1) (2025-11-13)

### Bug Fixes

- **StackedBarChart:** Fix stacked bar chart ([#1046](https://github.com/chanzuckerberg/sci-components/issues/1046)) ([532d83d](https://github.com/chanzuckerberg/sci-components/commit/532d83d704192d233f1611ef7516b7f26c1c124c))

# [0.9.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/mcp@0.8.1...@czi-sds/mcp@0.9.0) (2025-11-10)

### Features

- **StackedBarChart:** implement bar chart in codebase ([#1042](https://github.com/chanzuckerberg/sci-components/issues/1042)) ([bc6078d](https://github.com/chanzuckerberg/sci-components/commit/bc6078d2b3185a8fea305935de43b4583d941f9a))

## [0.8.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/mcp@0.8.0...@czi-sds/mcp@0.8.1) (2025-11-06)

### Bug Fixes

- **NavigationHeader:** fix navigation header animations ([#1038](https://github.com/chanzuckerberg/sci-components/issues/1038)) ([023a822](https://github.com/chanzuckerberg/sci-components/commit/023a822e0d72171186c22cca26405a9a410b80cc))

# [0.8.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/mcp@0.7.0...@czi-sds/mcp@0.8.0) (2025-11-05)

### Features

- **navigationhedaer:** optional header and footer titles ([#1034](https://github.com/chanzuckerberg/sci-components/issues/1034)) ([b4e736b](https://github.com/chanzuckerberg/sci-components/commit/b4e736bdb496fc6643c72c37af1ed4308ab47929))

# [0.7.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/mcp@0.6.0...@czi-sds/mcp@0.7.0) (2025-11-05)

### Features

- **navigationHeader:** implement header navigation drawer style ([#1030](https://github.com/chanzuckerberg/sci-components/issues/1030)) ([476f386](https://github.com/chanzuckerberg/sci-components/commit/476f386eed21ed19dd916dc8863d217dfa9731d1))

# [0.6.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/mcp@0.5.4...@czi-sds/mcp@0.6.0) (2025-10-23)

### Bug Fixes

- **dialog:** fix close button size + new tailwind class support for inputs ([#1026](https://github.com/chanzuckerberg/sci-components/issues/1026)) ([5f7e8b1](https://github.com/chanzuckerberg/sci-components/commit/5f7e8b1fc9cd21a9c9309652d9d54d37e478116a))

### Features

- Hero component ([#1018](https://github.com/chanzuckerberg/sci-components/issues/1018)) ([8f7370e](https://github.com/chanzuckerberg/sci-components/commit/8f7370e062df0ddc30ccfddbbf09d7a05dde4cfb))
- **typography:** Added new xxxxs body and tabular font sizes ([#1028](https://github.com/chanzuckerberg/sci-components/issues/1028)) ([a66e56b](https://github.com/chanzuckerberg/sci-components/commit/a66e56bb95748fd78c146779fe5ddedfbc4f78b8))

## [0.5.4](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/mcp@0.5.3...@czi-sds/mcp@0.5.4) (2025-10-07)

### Bug Fixes

- **navigationheader:** fixes nav header dropdowns position ([#1019](https://github.com/chanzuckerberg/sci-components/issues/1019)) ([c586982](https://github.com/chanzuckerberg/sci-components/commit/c586982ff7603244feca13df212a1aa88dac4a42))
- **storybook:** upgrade to Storybook v9 ([#1011](https://github.com/chanzuckerberg/sci-components/issues/1011)) ([949f132](https://github.com/chanzuckerberg/sci-components/commit/949f13293332f9be2f8c8492018c163c701ae552))

## [0.5.3](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/mcp@0.5.2...@czi-sds/mcp@0.5.3) (2025-10-02)

**Note:** Version bump only for package @czi-sds/mcp

## [0.5.2](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/mcp@0.5.1...@czi-sds/mcp@0.5.2) (2025-08-27)

### Bug Fixes

- **mcp:** fix light/dark mode tailwind tokens tool on the mcp server ([#1009](https://github.com/chanzuckerberg/sci-components/issues/1009)) ([379ed4c](https://github.com/chanzuckerberg/sci-components/commit/379ed4c2a8f719c8049014f7e96b3eb3b4dbccbb))

## [0.5.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/mcp@0.5.0...@czi-sds/mcp@0.5.1) (2025-08-21)

### Bug Fixes

- **mcp:** fix mcp server resources ([#1007](https://github.com/chanzuckerberg/sci-components/issues/1007)) ([f81efa0](https://github.com/chanzuckerberg/sci-components/commit/f81efa0fe81f3d33a40ea7257a07516ec86ea645))

# [0.5.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/mcp@0.4.0...@czi-sds/mcp@0.5.0) (2025-08-21)

### Features

- add MCP design system rules for consistent SDS usage ([#1004](https://github.com/chanzuckerberg/sci-components/issues/1004)) ([482027d](https://github.com/chanzuckerberg/sci-components/commit/482027d51f92273f8c3638eaf31e936c6866d6ed))

# [0.4.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/mcp@0.3.0...@czi-sds/mcp@0.4.0) (2025-08-20)

### Features

- **mcp:** fixed get-component-props tool ([#1001](https://github.com/chanzuckerberg/sci-components/issues/1001)) ([1713636](https://github.com/chanzuckerberg/sci-components/commit/17136368961a133ecc6f448b686f28d5d8adf6c3))

# [0.3.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/mcp@0.2.2...@czi-sds/mcp@0.3.0) (2025-08-20)

### Features

- Add comprehensive Zeroheight documentation export system ([#997](https://github.com/chanzuckerberg/sci-components/issues/997)) ([e95df68](https://github.com/chanzuckerberg/sci-components/commit/e95df6848e344f8231991c2bd8d999e72343ff9d))

## [0.2.2](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/mcp@0.2.1...@czi-sds/mcp@0.2.2) (2025-08-19)

### Bug Fixes

- Fix get tailwind tokens tool on mcp ([#995](https://github.com/chanzuckerberg/sci-components/issues/995)) ([5373fb6](https://github.com/chanzuckerberg/sci-components/commit/5373fb6bce49bad65d7017ec945ff4d3af9b74e1))

## [0.2.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/mcp@0.2.0...@czi-sds/mcp@0.2.1) (2025-08-18)

### Bug Fixes

- **inputdropdown:** fix props forwarding ([#989](https://github.com/chanzuckerberg/sci-components/issues/989)) ([e0ad0cf](https://github.com/chanzuckerberg/sci-components/commit/e0ad0cf00c3ba8a2994b89afe013df684228d4c2))

# 0.2.0 (2025-08-18)

### Features

- SDS MCP Server ([#987](https://github.com/chanzuckerberg/sci-components/issues/987)) ([414d0a9](https://github.com/chanzuckerberg/sci-components/commit/414d0a9c69c07517b903e5e9cbd5f6c16a632401))
