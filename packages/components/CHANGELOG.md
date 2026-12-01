# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [25.1.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@25.1.0...@czi-sds/components@25.1.1) (2026-12-01)

### Bug Fixes

- **icons:** make @czi-sds/icons and @czi-sds/components build under Turbopack ([#1240](https://github.com/chanzuckerberg/sci-components/issues/1240)) ([bdc4c11](https://github.com/chanzuckerberg/sci-components/commit/bdc4c111c1508b091e7c04b77bd4844f4553c2c9)), closes [#1219](https://github.com/chanzuckerberg/sci-components/issues/1219)
- **Legend:** open the overflow menu from StackedBarChart, fix anchoring and scroll lock ([#1239](https://github.com/chanzuckerberg/sci-components/issues/1239)) ([9c2a2bf](https://github.com/chanzuckerberg/sci-components/commit/9c2a2bf237992812e94a9a96dab69ef952f33af5))

# [25.1.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@25.0.1...@czi-sds/components@25.1.0) (2026-11-30)

### Features

- **icons:** refactor internal icons to use the new phosphor icons ([#1232](https://github.com/chanzuckerberg/sci-components/issues/1232)) ([4a028b7](https://github.com/chanzuckerberg/sci-components/commit/4a028b771ea07b8f413d5b5f2279a10de1f00b7b))

## [25.0.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@25.0.0...@czi-sds/components@25.0.1) (2026-11-02)

### Bug Fixes

- Remove MUI Icons as a dependency ([#1230](https://github.com/chanzuckerberg/sci-components/issues/1230)) ([8b1b3a3](https://github.com/chanzuckerberg/sci-components/commit/8b1b3a3aa30b8ac2f4a2830906b99e87262c50ea))

# [25.0.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@24.2.1...@czi-sds/components@25.0.0) (2026-10-28)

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

## [24.2.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@24.2.0...@czi-sds/components@24.2.1) (2026-09-18)

### Bug Fixes

- declare sideEffects on components and data-viz ([#1195](https://github.com/chanzuckerberg/sci-components/issues/1195)) ([e441206](https://github.com/chanzuckerberg/sci-components/commit/e4412064d02d9cd11fdd8325ba3171dccecbe350)), closes [#1193](https://github.com/chanzuckerberg/sci-components/issues/1193)

# [24.2.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@24.1.0...@czi-sds/components@24.2.0) (2026-09-08)

### Features

- **StructureViewer:** MolStar component ([#1177](https://github.com/chanzuckerberg/sci-components/issues/1177)) ([c321878](https://github.com/chanzuckerberg/sci-components/commit/c3218785f1b8db5d9edc1597709051fd05505fcc))

# [24.1.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@24.0.0...@czi-sds/components@24.1.0) (2026-08-19)

### Features

- **docs:** pull Zeroheight docs into Storybook ([#1166](https://github.com/chanzuckerberg/sci-components/issues/1166)) ([bbe0a17](https://github.com/chanzuckerberg/sci-components/commit/bbe0a1761267445acdd213c53e9406b371be535a))

# [24.0.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@23.9.0...@czi-sds/components@24.0.0) (2026-07-20)

### Features

- **release:** release ([#1152](https://github.com/chanzuckerberg/sci-components/issues/1152)) ([2496bb5](https://github.com/chanzuckerberg/sci-components/commit/2496bb56e31e04fcaf1f326f63ff99468ea403b9))

### BREAKING CHANGES

- **release:** MUI v9 upgrades

# [23.9.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@23.8.0...@czi-sds/components@23.9.0) (2026-07-20)

### Features

- **release:** release ([#1149](https://github.com/chanzuckerberg/sci-components/issues/1149)) ([7977726](https://github.com/chanzuckerberg/sci-components/commit/797772606829a4421e77cfb2e25c815962154509))

# [23.8.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@23.7.0...@czi-sds/components@23.8.0) (2026-07-18)

### Bug Fixes

- **navigationheader:** fix chevron icon sizes ([#1136](https://github.com/chanzuckerberg/sci-components/issues/1136)) ([1438379](https://github.com/chanzuckerberg/sci-components/commit/1438379a4d34bfde996f16706fa69b9b494b4e78))

### Features

- MUI upgrade v5 => v7 => v9 ([#1138](https://github.com/chanzuckerberg/sci-components/issues/1138)) ([88600a8](https://github.com/chanzuckerberg/sci-components/commit/88600a80e7cf8bbd5cb2dd32e28bb7cd2529ab5d))

# [23.7.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@23.6.0...@czi-sds/components@23.7.0) (2026-06-08)

### Bug Fixes

- **notification:** fix close button position and styles ([#1131](https://github.com/chanzuckerberg/sci-components/issues/1131)) ([c6c2af3](https://github.com/chanzuckerberg/sci-components/commit/c6c2af3f04936e7f1da0c3da3be78cc521e98b9e))

### Features

- add Emotion babel plugin to Rollup build (Vite support) ([#1109](https://github.com/chanzuckerberg/sci-components/issues/1109)) ([6b3d55c](https://github.com/chanzuckerberg/sci-components/commit/6b3d55c1503d0df1b0d37b1e60045938a79196aa))
- bump MUI peer dep minimums for React 19 support ([#1133](https://github.com/chanzuckerberg/sci-components/issues/1133)) ([49b3b9a](https://github.com/chanzuckerberg/sci-components/commit/49b3b9a0f3ec7787cfb1cdbd299602debb07c4c2))

# [23.6.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@23.5.0...@czi-sds/components@23.6.0) (2026-02-23)

### Features

- **precomposedtable:** added column filtering ([#1099](https://github.com/chanzuckerberg/sci-components/issues/1099)) ([eb54c15](https://github.com/chanzuckerberg/sci-components/commit/eb54c1570c4c0e6169bee93c71eed2c8370048b9))

# [23.5.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@23.4.0...@czi-sds/components@23.5.0) (2026-02-14)

### Bug Fixes

- **buttontoggle:** fix buttontoggles styles in buttongroups ([#1093](https://github.com/chanzuckerberg/sci-components/issues/1093)) ([51b1eb7](https://github.com/chanzuckerberg/sci-components/commit/51b1eb7b237aaac13b865b4ebe87ce7233b72040))

### Features

- **popover:** added a new Popover component to SDS ([#1092](https://github.com/chanzuckerberg/sci-components/issues/1092)) ([5a10800](https://github.com/chanzuckerberg/sci-components/commit/5a1080014512bd02209d42c8caef308f26283b03))
- **SegmentedControl:** Add label-only variant and tooltip customization ([#1095](https://github.com/chanzuckerberg/sci-components/issues/1095)) ([0154cb9](https://github.com/chanzuckerberg/sci-components/commit/0154cb9c536136a31ce61f6f346cc122f2b5cc2e))

# [23.4.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@23.3.4...@czi-sds/components@23.4.0) (2026-02-09)

### Features

- Precomposed table based on Tanstack table ([#984](https://github.com/chanzuckerberg/sci-components/issues/984)) ([a8fa8bd](https://github.com/chanzuckerberg/sci-components/commit/a8fa8bdc035db225052811572147f6d26e8f38f5))

## [23.3.4](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@23.3.3...@czi-sds/components@23.3.4) (2026-02-04)

**Note:** Version bump only for package @czi-sds/components

## [23.3.3](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@23.3.2...@czi-sds/components@23.3.3) (2026-02-03)

**Note:** Version bump only for package @czi-sds/components

## [23.3.2](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@23.3.1...@czi-sds/components@23.3.2) (2026-01-30)

### Bug Fixes

- **buttongroup:** fixed disable buttons styles in the group ([#1086](https://github.com/chanzuckerberg/sci-components/issues/1086)) ([ff63d65](https://github.com/chanzuckerberg/sci-components/commit/ff63d6506cd8975ded51fb6a7f6747d969fff9b8))

## [23.3.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@23.3.0...@czi-sds/components@23.3.1) (2026-01-28)

**Note:** Version bump only for package @czi-sds/components

# [23.3.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@23.2.1...@czi-sds/components@23.3.0) (2026-01-21)

### Features

- **icons:** Add CxG icons to SDS ([#1080](https://github.com/chanzuckerberg/sci-components/issues/1080)) ([cd91e3c](https://github.com/chanzuckerberg/sci-components/commit/cd91e3c15ae8828929a118ca90adad2f5bc7b153))

## [23.2.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@23.2.0...@czi-sds/components@23.2.1) (2025-12-12)

### Bug Fixes

- **tags:** fixed tags spacing style in different sds components ([#1071](https://github.com/chanzuckerberg/sci-components/issues/1071)) ([ca0e068](https://github.com/chanzuckerberg/sci-components/commit/ca0e068bdc4aaeb3d724a3b4c251f1714018f91f))

# [23.2.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@23.1.0...@czi-sds/components@23.2.0) (2025-12-12)

### Bug Fixes

- **autocomplete:** fixed a bug with disabled options in the autocomplete and dropdowns ([#1065](https://github.com/chanzuckerberg/sci-components/issues/1065)) ([9ea2f19](https://github.com/chanzuckerberg/sci-components/commit/9ea2f1983367ff1f2350247755d2426a2c362158))

### Features

- **contentcard:** fix border rendering + dropdownmenu: add subtitle support ([#1064](https://github.com/chanzuckerberg/sci-components/issues/1064)) ([a4e62c4](https://github.com/chanzuckerberg/sci-components/commit/a4e62c4ac73bbca3c51a4cd2a7e2ccbe38c2bb75))
- **intentmessage:** initial implementation ([#1069](https://github.com/chanzuckerberg/sci-components/issues/1069)) ([31b5d4c](https://github.com/chanzuckerberg/sci-components/commit/31b5d4c4fea6fbdf97b9fa5619d276ce20eb9d78))

# [23.1.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@23.0.0...@czi-sds/components@23.1.0) (2025-11-21)

### Features

- **navigationhedaer:** added new onDrawerStyleNavItemHover prop to the NavigationHeader ([#1057](https://github.com/chanzuckerberg/sci-components/issues/1057)) ([6675716](https://github.com/chanzuckerberg/sci-components/commit/6675716ec722a5e50c4a7626f5b9dbe79d2caa5d))

# [23.0.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.17.1...@czi-sds/components@23.0.0) (2025-11-21)

### Bug Fixes

- **legend:** show background color on legend item when an chart segment is hovered ([#1053](https://github.com/chanzuckerberg/sci-components/issues/1053)) ([3af579c](https://github.com/chanzuckerberg/sci-components/commit/3af579c43d08ec2a8219bf122e5a65e2ec576c76))
- **NavigationHeader:** Fix NavigationHeader mobile layout bugs and improve hover drawer interaction ([#1052](https://github.com/chanzuckerberg/sci-components/issues/1052)) ([72fd00a](https://github.com/chanzuckerberg/sci-components/commit/72fd00a7a873a1dc97785148a30ef55b094ac2f1))

### Features

- **callout:** added accent intent to Banner, Callout and Notification components ([#1054](https://github.com/chanzuckerberg/sci-components/issues/1054)) ([766607d](https://github.com/chanzuckerberg/sci-components/commit/766607da5c048e5e5b08f507a311d283d72cc1c7))
- **spaces:** introduced a new spaces.xxxl variable ([#1055](https://github.com/chanzuckerberg/sci-components/issues/1055)) ([612a055](https://github.com/chanzuckerberg/sci-components/commit/612a055cbdbdf81bd904df8261a34102b4bd5589))

### BREAKING CHANGES

- **spaces:** Teams are required to replace the old spaces.xxl with the new spaces.xxxl variable

- fix(heatmap): removed snapshots for the heatmaop component

## [22.17.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.17.0...@czi-sds/components@22.17.1) (2025-11-13)

### Bug Fixes

- **StackedBarChart:** Fix stacked bar chart ([#1046](https://github.com/chanzuckerberg/sci-components/issues/1046)) ([532d83d](https://github.com/chanzuckerberg/sci-components/commit/532d83d704192d233f1611ef7516b7f26c1c124c))

# [22.17.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.16.3...@czi-sds/components@22.17.0) (2025-11-10)

### Features

- **StackedBarChart:** implement bar chart in codebase ([#1042](https://github.com/chanzuckerberg/sci-components/issues/1042)) ([bc6078d](https://github.com/chanzuckerberg/sci-components/commit/bc6078d2b3185a8fea305935de43b4583d941f9a))

## [22.16.3](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.16.2...@czi-sds/components@22.16.3) (2025-11-06)

### Bug Fixes

- **navigationheader:** fixed drawer items spacings + nav footer colors ([#1040](https://github.com/chanzuckerberg/sci-components/issues/1040)) ([2023bee](https://github.com/chanzuckerberg/sci-components/commit/2023bee335fb661c949ae6ac110be05f3532da87))

## [22.16.2](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.16.1...@czi-sds/components@22.16.2) (2025-11-06)

### Bug Fixes

- **NavigationHeader:** fix navigation header animations ([#1038](https://github.com/chanzuckerberg/sci-components/issues/1038)) ([023a822](https://github.com/chanzuckerberg/sci-components/commit/023a822e0d72171186c22cca26405a9a410b80cc))

## [22.16.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.16.0...@czi-sds/components@22.16.1) (2025-11-05)

### Bug Fixes

- **navigationhedaer:** nav header title ([#1036](https://github.com/chanzuckerberg/sci-components/issues/1036)) ([62d02e1](https://github.com/chanzuckerberg/sci-components/commit/62d02e1cd6f9809969894def63c7edb9a26d6486))

# [22.16.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.15.1...@czi-sds/components@22.16.0) (2025-11-05)

### Features

- **navigationhedaer:** optional header and footer titles ([#1034](https://github.com/chanzuckerberg/sci-components/issues/1034)) ([b4e736b](https://github.com/chanzuckerberg/sci-components/commit/b4e736bdb496fc6643c72c37af1ed4308ab47929))

## [22.15.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.15.0...@czi-sds/components@22.15.1) (2025-11-05)

### Bug Fixes

- **navigationheader:** fix navigation header action buttons style in dark mode ([#1032](https://github.com/chanzuckerberg/sci-components/issues/1032)) ([5fc93c0](https://github.com/chanzuckerberg/sci-components/commit/5fc93c0b6c0aa64c3165f80e49b067ab13ed66c6))

# [22.15.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.14.0...@czi-sds/components@22.15.0) (2025-11-05)

### Features

- **navigationHeader:** implement header navigation drawer style ([#1030](https://github.com/chanzuckerberg/sci-components/issues/1030)) ([476f386](https://github.com/chanzuckerberg/sci-components/commit/476f386eed21ed19dd916dc8863d217dfa9731d1))

# [22.14.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.13.3...@czi-sds/components@22.14.0) (2025-10-23)

### Bug Fixes

- **dialog:** fix close button size + new tailwind class support for inputs ([#1026](https://github.com/chanzuckerberg/sci-components/issues/1026)) ([5f7e8b1](https://github.com/chanzuckerberg/sci-components/commit/5f7e8b1fc9cd21a9c9309652d9d54d37e478116a))

### Features

- Hero component ([#1018](https://github.com/chanzuckerberg/sci-components/issues/1018)) ([8f7370e](https://github.com/chanzuckerberg/sci-components/commit/8f7370e062df0ddc30ccfddbbf09d7a05dde4cfb))
- **typography:** Added new xxxxs body and tabular font sizes ([#1028](https://github.com/chanzuckerberg/sci-components/issues/1028)) ([a66e56b](https://github.com/chanzuckerberg/sci-components/commit/a66e56bb95748fd78c146779fe5ddedfbc4f78b8))

## [22.13.3](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.13.2...@czi-sds/components@22.13.3) (2025-10-15)

### Bug Fixes

- **complexfilter:** exposed new onopen and onclose events ([#1023](https://github.com/chanzuckerberg/sci-components/issues/1023)) ([71eb3c5](https://github.com/chanzuckerberg/sci-components/commit/71eb3c50c61200c56c79e2b45a7fc3a81a90f4cd))

## [22.13.2](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.13.1...@czi-sds/components@22.13.2) (2025-10-10)

**Note:** Version bump only for package @czi-sds/components

## [22.13.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.13.0...@czi-sds/components@22.13.1) (2025-10-07)

### Bug Fixes

- **inputdropdown:** fix label ([#1017](https://github.com/chanzuckerberg/sci-components/issues/1017)) ([b786962](https://github.com/chanzuckerberg/sci-components/commit/b7869626a9c628f8b32dc4ea1d4862b784bf8847))
- **navigationheader:** fixes nav header dropdowns position ([#1019](https://github.com/chanzuckerberg/sci-components/issues/1019)) ([c586982](https://github.com/chanzuckerberg/sci-components/commit/c586982ff7603244feca13df212a1aa88dac4a42))
- **storybook:** upgrade to Storybook v9 ([#1011](https://github.com/chanzuckerberg/sci-components/issues/1011)) ([949f132](https://github.com/chanzuckerberg/sci-components/commit/949f13293332f9be2f8c8492018c163c701ae552))

# [22.13.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.12.0...@czi-sds/components@22.13.0) (2025-10-02)

### Features

- **icons:** new icons ([#1014](https://github.com/chanzuckerberg/sci-components/issues/1014)) ([f2ad5dd](https://github.com/chanzuckerberg/sci-components/commit/f2ad5dd8e131ae5537f98569761fa1b91e639708))

# [22.12.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.11.4...@czi-sds/components@22.12.0) (2025-09-29)

### Features

- Add sparkle icon ([#1012](https://github.com/chanzuckerberg/sci-components/issues/1012)) ([72ac6d2](https://github.com/chanzuckerberg/sci-components/commit/72ac6d28759a1312491f8ac8b3664fbc75fbfe2a))

## [22.11.4](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.11.3...@czi-sds/components@22.11.4) (2025-08-21)

**Note:** Version bump only for package @czi-sds/components

## [22.11.3](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.11.2...@czi-sds/components@22.11.3) (2025-08-19)

### Bug Fixes

- Fix content card styles ([#993](https://github.com/chanzuckerberg/sci-components/issues/993)) ([d595b5d](https://github.com/chanzuckerberg/sci-components/commit/d595b5d783a4b17f713956c9bbbdef5fd0bb6a01))

## [22.11.2](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.11.1...@czi-sds/components@22.11.2) (2025-08-19)

### Bug Fixes

- **contentcard:** fixed Clickable ContentCard hover styles ([#991](https://github.com/chanzuckerberg/sci-components/issues/991)) ([76c9333](https://github.com/chanzuckerberg/sci-components/commit/76c9333ce5a4fa6fdd66e703d76b953e40fdfe98))

## [22.11.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.11.0...@czi-sds/components@22.11.1) (2025-08-18)

### Bug Fixes

- **inputdropdown:** fix props forwarding ([#989](https://github.com/chanzuckerberg/sci-components/issues/989)) ([e0ad0cf](https://github.com/chanzuckerberg/sci-components/commit/e0ad0cf00c3ba8a2994b89afe013df684228d4c2))

# [22.11.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.10.1...@czi-sds/components@22.11.0) (2025-08-18)

### Features

- implement SDS polish changes ([#985](https://github.com/chanzuckerberg/sci-components/issues/985)) ([6fd0caf](https://github.com/chanzuckerberg/sci-components/commit/6fd0caf01a8aae38a7dd0a4ec8dae20be649e9f0)), closes [#6c6c6](https://github.com/chanzuckerberg/sci-components/issues/6c6c6) [#7a7a7](https://github.com/chanzuckerberg/sci-components/issues/7a7a7)
- SDS MCP Server ([#987](https://github.com/chanzuckerberg/sci-components/issues/987)) ([414d0a9](https://github.com/chanzuckerberg/sci-components/commit/414d0a9c69c07517b903e5e9cbd5f6c16a632401))

## [22.10.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.10.0...@czi-sds/components@22.10.1) (2025-07-29)

### Bug Fixes

- **navigationheader:** fixed dark mode and inverted mode styles ([#980](https://github.com/chanzuckerberg/sci-components/issues/980)) ([5275126](https://github.com/chanzuckerberg/sci-components/commit/527512679f22982c21d39a182db986553f2b2627))

# [22.10.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.9.1...@czi-sds/components@22.10.0) (2025-07-28)

### Features

- add sections to dropdown menus in navs ([#978](https://github.com/chanzuckerberg/sci-components/issues/978)) ([b2b4079](https://github.com/chanzuckerberg/sci-components/commit/b2b40795da95b33619b9a2f7bbcf84e807c93345))

## [22.9.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.9.0...@czi-sds/components@22.9.1) (2025-07-21)

### Bug Fixes

- **navigationheader:** add onClick for PrimaryNavItems of type dropdown ([#975](https://github.com/chanzuckerberg/sci-components/issues/975)) ([f6e669e](https://github.com/chanzuckerberg/sci-components/commit/f6e669e1c95d229ed9a1acd6f80a58495615c764))

# [22.9.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.8.0...@czi-sds/components@22.9.0) (2025-06-05)

### Features

- **Panel:** add isBackdropClickEnabled prop ([#973](https://github.com/chanzuckerberg/sci-components/issues/973)) ([9a81dcc](https://github.com/chanzuckerberg/sci-components/commit/9a81dcc894b75265c069998d3ad5085d6cb2c554))

# [22.8.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.7.0...@czi-sds/components@22.8.0) (2025-05-30)

### Features

- **Dropdown:** Add optional prop - isSearchAutoFocus ([#971](https://github.com/chanzuckerberg/sci-components/issues/971)) ([5c3b9f2](https://github.com/chanzuckerberg/sci-components/commit/5c3b9f2e4f98017d5a8829a215ae2e53d89eff07))

# [22.7.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.6.0...@czi-sds/components@22.7.0) (2025-05-08)

### Bug Fixes

- Update panel header margin-bottom to use spaces.xl instead of spaces.xxl ([#967](https://github.com/chanzuckerberg/sci-components/issues/967)) ([a6de6c7](https://github.com/chanzuckerberg/sci-components/commit/a6de6c705e9bb214b2fc9e4d088f0ed56d73fd8b))

### Features

- Added new component slot prop to tooltips and fixed width prop ([#968](https://github.com/chanzuckerberg/sci-components/issues/968)) ([c7a9586](https://github.com/chanzuckerberg/sci-components/commit/c7a95861fe3fdc6d53e5c542ccb78181eb18658c))

# [22.6.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.5.7...@czi-sds/components@22.6.0) (2025-05-05)

### Features

- New QuestionMarkCircleSmall icon ([#965](https://github.com/chanzuckerberg/sci-components/issues/965)) ([f77991c](https://github.com/chanzuckerberg/sci-components/commit/f77991c87a303cab4f3bbbe32b77c341ebd5b6fc))

## [22.5.7](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.5.6...@czi-sds/components@22.5.7) (2025-04-24)

### Bug Fixes

- **MenuItem:** Add display flex to icon wrapper to fix the check icon position ([#962](https://github.com/chanzuckerberg/sci-components/issues/962)) ([2d27f2c](https://github.com/chanzuckerberg/sci-components/commit/2d27f2c3cafe59fa9d9691f800ef79cd7caa7a97))

## [22.5.6](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.5.5...@czi-sds/components@22.5.6) (2025-04-23)

### Bug Fixes

- **NavigationHeader:** Use dynamic height for nav header ([#960](https://github.com/chanzuckerberg/sci-components/issues/960)) ([20222a1](https://github.com/chanzuckerberg/sci-components/commit/20222a1285c2656d756c8e02fcf87971a814867a))

## [22.5.5](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.5.4...@czi-sds/components@22.5.5) (2025-04-23)

### Bug Fixes

- **NavigationJumpTo:** Refactored querySelector to getElementById and changed default width to 100% ([d72fbe2](https://github.com/chanzuckerberg/sci-components/commit/d72fbe298fae46857aeebfe1f21fd900ae3d6baa))

## [22.5.4](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.5.3...@czi-sds/components@22.5.4) (2025-04-23)

### Bug Fixes

- **NavigationJumpTo:** Fixed NavigationJumpTo Scroll and whiteSpace styles ([#957](https://github.com/chanzuckerberg/sci-components/issues/957)) ([f9ce5f3](https://github.com/chanzuckerberg/sci-components/commit/f9ce5f37c5e31d1fff865c5720fb5ebedaca8870))

## [22.5.3](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.5.2...@czi-sds/components@22.5.3) (2025-04-17)

### Bug Fixes

- **InputDropdown:** fixed width prop ([#952](https://github.com/chanzuckerberg/sci-components/issues/952)) ([5338d4c](https://github.com/chanzuckerberg/sci-components/commit/5338d4cc544f86703ae4220ce95a33f5e2b1c48d))

## [22.5.2](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.5.1...@czi-sds/components@22.5.2) (2025-04-17)

### Bug Fixes

- Add showSectionHeader prop to TooltipTable ([#950](https://github.com/chanzuckerberg/sci-components/issues/950)) ([8bdd45a](https://github.com/chanzuckerberg/sci-components/commit/8bdd45ab3d0cd4ef6795bed6540eccd5fd62e6fd))

## [22.5.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.5.0...@czi-sds/components@22.5.1) (2025-04-16)

### Bug Fixes

- dropdown and DropdownMenu props ([#947](https://github.com/chanzuckerberg/sci-components/issues/947)) ([7e7a416](https://github.com/chanzuckerberg/sci-components/commit/7e7a416a90e35d435998fb51f02ed68a3a75c61c))

# [22.5.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.4.0...@czi-sds/components@22.5.0) (2025-04-03)

### Features

- **ContentCard:** Add ReactNode Support to ContentCard Title Components ([#945](https://github.com/chanzuckerberg/sci-components/issues/945)) ([c737057](https://github.com/chanzuckerberg/sci-components/commit/c73705790950046484e1fb233f6d1f95d595b850))

# [22.4.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.3.3...@czi-sds/components@22.4.0) (2025-03-27)

### Features

- **NavigationHeader:** Added dropdown variant to primary nav items ([#943](https://github.com/chanzuckerberg/sci-components/issues/943)) ([7037a43](https://github.com/chanzuckerberg/sci-components/commit/7037a437bf15d1f6e47f08bcce1ba0eb11fc1fb1))

## [22.3.3](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.3.2...@czi-sds/components@22.3.3) (2025-03-24)

### Bug Fixes

- **NavHeader, NavFooter:** VCP dark mode changes ([#941](https://github.com/chanzuckerberg/sci-components/issues/941)) ([5f55b95](https://github.com/chanzuckerberg/sci-components/commit/5f55b9519626429b6fe3c0c1fde3d3b81697966e))

## [22.3.2](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.3.1...@czi-sds/components@22.3.2) (2025-03-14)

### Bug Fixes

- **ContentCard:** Fixed ContentCard content height + Fixed TS types on CC ([#939](https://github.com/chanzuckerberg/sci-components/issues/939)) ([de02cd2](https://github.com/chanzuckerberg/sci-components/commit/de02cd21ca3ef26f9e0e26c36fe19634963f4302))

## [22.3.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.3.0...@czi-sds/components@22.3.1) (2025-03-12)

**Note:** Version bump only for package @czi-sds/components

# [22.3.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.2.1...@czi-sds/components@22.3.0) (2025-02-27)

### Features

- **contentcard:** first implementation ([#935](https://github.com/chanzuckerberg/sci-components/issues/935)) ([82f4f94](https://github.com/chanzuckerberg/sci-components/commit/82f4f94c34956c88154bbf6dda71947a070566a8))
- **NavigationFooter:** implement NavigationFooter component ([#886](https://github.com/chanzuckerberg/sci-components/issues/886)) ([44e6252](https://github.com/chanzuckerberg/sci-components/commit/44e6252685b3bede24e415712c559142fa7dbab2))

## [22.2.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.2.0...@czi-sds/components@22.2.1) (2025-02-19)

### Bug Fixes

- **styles:** Inverted styles on Button and InputSearch ignore custom themes. ([#931](https://github.com/chanzuckerberg/sci-components/issues/931)) ([04d1dca](https://github.com/chanzuckerberg/sci-components/commit/04d1dca00134961f31a22226fc1aac7255fefebf))

# [22.2.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.1.2...@czi-sds/components@22.2.0) (2025-02-13)

### Features

- **NavigationHeader:** implement NavigationHeader component ([#885](https://github.com/chanzuckerberg/sci-components/issues/885)) ([97ba7f5](https://github.com/chanzuckerberg/sci-components/commit/97ba7f58efee4754aafef6bb4b597b8f88a18e02)), closes [#728](https://github.com/chanzuckerberg/sci-components/issues/728)

## [22.1.2](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.1.1...@czi-sds/components@22.1.2) (2025-01-30)

### Bug Fixes

- **headercell:** added new hover prop to control component hover state ([#928](https://github.com/chanzuckerberg/sci-components/issues/928)) ([6a31635](https://github.com/chanzuckerberg/sci-components/commit/6a31635c1064fafa4f26d75d7304fc4c19815a0b))

## [22.1.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.1.0...@czi-sds/components@22.1.1) (2025-01-09)

### Bug Fixes

- **design-tokens:** fixed font family ([#921](https://github.com/chanzuckerberg/sci-components/issues/921)) ([551de94](https://github.com/chanzuckerberg/sci-components/commit/551de9439426b78703ffaad7b5a6a0c9066b4e40))

# [22.1.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@22.0.0...@czi-sds/components@22.1.0) (2024-12-18)

### Bug Fixes

- **panel:** fix circular dependency error ([d818901](https://github.com/chanzuckerberg/sci-components/commit/d8189012762c0e2c32325e29813a25f1faf9e55f))

### Features

- **InputCheckbox:** refactor `InputCheckbox` and `InputRadio` ([#904](https://github.com/chanzuckerberg/sci-components/issues/904)) ([74fec41](https://github.com/chanzuckerberg/sci-components/commit/74fec4189426782661f28e56bd77a3f912a5cdd1))

# [22.0.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@21.7.1...@czi-sds/components@22.0.0) (2024-12-04)

### Bug Fixes

- **tailwind:** new typography config for tailwind to use with typography plugin + fixed font vars ([#914](https://github.com/chanzuckerberg/sci-components/issues/914)) ([cc895e8](https://github.com/chanzuckerberg/sci-components/commit/cc895e8a8d3f625af05f4b6a32456282c90d1af5))

### BREAKING CHANGES

- **tailwind:** More info on this can be found in the ZeroHeight docs under Tailwind configuration.

## [21.7.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@21.7.0...@czi-sds/components@21.7.1) (2024-11-27)

### Bug Fixes

- **inputs:** fix intent prop type ([#899](https://github.com/chanzuckerberg/sci-components/issues/899)) ([064f1b4](https://github.com/chanzuckerberg/sci-components/commit/064f1b46072e26af7fd55af081e9f475d28cf053))
- **variables:** fix design token variables ([2c1aff5](https://github.com/chanzuckerberg/sci-components/commit/2c1aff5816484ca1a74fa09407044468324f0490))

# [21.7.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@21.6.3...@czi-sds/components@21.7.0) (2024-11-14)

### Bug Fixes

- **build:** build new css vvariables ([91a3874](https://github.com/chanzuckerberg/sci-components/commit/91a3874230a836ed803dafc9138c9708e1b4f80f))
- **inputs:** fix border color of inputs based on intent prop ([#895](https://github.com/chanzuckerberg/sci-components/issues/895)) ([8810c07](https://github.com/chanzuckerberg/sci-components/commit/8810c07dc24560bb353e231a63c456d6acccc1a8))

### Features

- **breakpoints:** added new SDS breakpoints ([#888](https://github.com/chanzuckerberg/sci-components/issues/888)) ([a809c01](https://github.com/chanzuckerberg/sci-components/commit/a809c018e3b7de62c457db6c21047b256ed6f959))
- **designtokens:** add narrow fonts to design tokens ([#892](https://github.com/chanzuckerberg/sci-components/issues/892)) ([dcbe4f7](https://github.com/chanzuckerberg/sci-components/commit/dcbe4f7246fbd5f51af3de12e9b9ccc2978c2a05))
- **styles/common:** mobile font styles ([#884](https://github.com/chanzuckerberg/sci-components/issues/884)) ([75375d3](https://github.com/chanzuckerberg/sci-components/commit/75375d3feb795a1bf1fbd24268e0a0a52fbb6bac))

## [21.6.3](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@21.6.2...@czi-sds/components@21.6.3) (2024-11-07)

### Bug Fixes

- **segmentedcontrol:** allow all buttons to be deselected y removing a condition in handleActive ([#891](https://github.com/chanzuckerberg/sci-components/issues/891)) ([5ef9167](https://github.com/chanzuckerberg/sci-components/commit/5ef91677a230f408b9fba974e3b801e2f41fc581))

## [21.6.2](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@21.6.1...@czi-sds/components@21.6.2) (2024-10-30)

**Note:** Version bump only for package @czi-sds/components

## [21.6.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@21.6.0...@czi-sds/components@21.6.1) (2024-10-23)

### Bug Fixes

- **link:** fix multi-line link text-decorations ([#880](https://github.com/chanzuckerberg/sci-components/issues/880)) ([0f3ed1d](https://github.com/chanzuckerberg/sci-components/commit/0f3ed1da867df27408f16df4151139dfd913678b))

# [21.6.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@21.5.0...@czi-sds/components@21.6.0) (2024-10-16)

### Bug Fixes

- **tag:** fix custom coloring of Tag component ([#866](https://github.com/chanzuckerberg/sci-components/issues/866)) ([268cdda](https://github.com/chanzuckerberg/sci-components/commit/268cddab07a92acf446e53170528d18e03108b17))

### Features

- **ButtonToggle:** implement new icon variant of toggle ([#860](https://github.com/chanzuckerberg/sci-components/issues/860)) ([3f532ad](https://github.com/chanzuckerberg/sci-components/commit/3f532ad20c6b872990c5122d93774ab6c87ee667))

# [21.5.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@21.4.0...@czi-sds/components@21.5.0) (2024-10-09)

### Features

- **icons:** add new s and xs sizes for the Book icon ([#873](https://github.com/chanzuckerberg/sci-components/issues/873)) ([a256f8c](https://github.com/chanzuckerberg/sci-components/commit/a256f8cc45d7f895130d9b326bace180f6a717e9))

# [21.4.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@21.3.0...@czi-sds/components@21.4.0) (2024-10-09)

### Features

- **segmentedcontrol:** add disabled state in button definition and controlled/uncontrolled state ([#869](https://github.com/chanzuckerberg/sci-components/issues/869)) ([d59af72](https://github.com/chanzuckerberg/sci-components/commit/d59af72ced81f4e4577aa85b6cd272a343170931))

# [21.3.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@21.2.0...@czi-sds/components@21.3.0) (2024-10-02)

### Bug Fixes

- **dropdownmenu:** fix header visibility and extra margin issue ([#855](https://github.com/chanzuckerberg/sci-components/issues/855)) ([c1b736c](https://github.com/chanzuckerberg/sci-components/commit/c1b736c91f4571baf4d248de30dd736a4027a211))
- **inputtext:** remove min-width from InputText and InputSearch ([#858](https://github.com/chanzuckerberg/sci-components/issues/858)) ([0efb03c](https://github.com/chanzuckerberg/sci-components/commit/0efb03c1b1e1f68036146d9406f5fae1c5b7ca29))

### Features

- **borders:** adds new border variables to support thick and extraThick intent borders ([#856](https://github.com/chanzuckerberg/sci-components/issues/856)) ([40afdc6](https://github.com/chanzuckerberg/sci-components/commit/40afdc67d5cdc0e80b9e19828268e0b779b0cd75))
- **inputs:** add positive intent to input compoennts to accomodate form validation components ([#857](https://github.com/chanzuckerberg/sci-components/issues/857)) ([6cfec93](https://github.com/chanzuckerberg/sci-components/commit/6cfec93ddcd879493ba384df02c6856a7b5085c2))
- **Panel:** implement panel component ([#850](https://github.com/chanzuckerberg/sci-components/issues/850)) ([486b2e7](https://github.com/chanzuckerberg/sci-components/commit/486b2e740ad0f1fc9f23df856ae11eae26d710e4))

# [21.2.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@21.1.0...@czi-sds/components@21.2.0) (2024-09-18)

### Bug Fixes

- **ButtonIcon:** add sdsStyle to doNotForwardProps ([#847](https://github.com/chanzuckerberg/sci-components/issues/847)) ([a29ce17](https://github.com/chanzuckerberg/sci-components/commit/a29ce17707f084768a0f267a10ef53002ac78c0e))

### Features

- **DropdownMenu:** Adds `titleElement` to `DropdownMenu` ([#840](https://github.com/chanzuckerberg/sci-components/issues/840)) ([f96cb8d](https://github.com/chanzuckerberg/sci-components/commit/f96cb8d3dbef928c24272580fb32323a963a4299))

# [21.1.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@21.0.0...@czi-sds/components@21.1.0) (2024-09-07)

### Bug Fixes

- **accordion:** defaultExpanded now works as expected ([#838](https://github.com/chanzuckerberg/sci-components/issues/838)) ([73a7837](https://github.com/chanzuckerberg/sci-components/commit/73a7837ce9066ce3ac50899c5fde6fbc176e6f96))
- **swc:** upgrade storybook to v8 and migrate to SWC from babel ([#841](https://github.com/chanzuckerberg/sci-components/issues/841)) ([bcab32f](https://github.com/chanzuckerberg/sci-components/commit/bcab32f178dfbbf1660fddb42fa546abc75bab12))

### Features

- **icons:** added new icons (Pause, Scale, Code) ([#837](https://github.com/chanzuckerberg/sci-components/issues/837)) ([488b50d](https://github.com/chanzuckerberg/sci-components/commit/488b50dd796525611781b99ae95e2d1277c61043))

# [21.0.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@20.8.0...@czi-sds/components@21.0.0) (2024-08-27)

### Bug Fixes

- **build:** fix variables.css file ([18a8baa](https://github.com/chanzuckerberg/sci-components/commit/18a8baaed9db46e603170cf304aece8a1612c942))

### Features

- **dark mode:** Implementation ([#815](https://github.com/chanzuckerberg/sci-components/issues/815)) ([252c86c](https://github.com/chanzuckerberg/sci-components/commit/252c86cbffa7c38b901ac501be5ef72d9998bb45))

### CHANGES

- **Added support for Dark Mode!**
  - Implemented dark mode support across all components and styles.
  - Updated design tokens to include dual Light and Dark Mode values, ensuring seamless theme transitions.
    - Full list of CSS variables can be found [here](https://github.com/chanzuckerberg/sci-components/blob/main/packages/components/src/common/styles-dictionary/css/variables.css).
    - Full list of SCSS variables is available [here](https://github.com/chanzuckerberg/sci-components/blob/main/packages/components/src/common/styles-dictionary/scss/_variables.scss)
    - Full list of Tailwind variables can be found [here](https://github.com/chanzuckerberg/sci-components/blob/main/packages/components/src/common/styles-dictionary/json/tailwind.json)
  - Integrated a theme switcher to toggle between Light and Dark Mode in the storybook.

- **Updated Button component:**
  - Introduced isAllCaps prop for toggling All Caps in Button labels.
  - Refined hover and pressed states for the minimal variant to align with Dark Mode standards.

- **Updated CellHeader component:**
  - When active is set to true, the sortIcon will always be displayed and cannot be hidden with the hideSortIcon prop.

- **Updated InputDropdown component:**
  - Removed sdsStage prop.
  - userInput stage is now automatically set if the InputDropdown has a value.

- **Updated Intent Prop on Input Components (InputCheckbox, InputRadio, InputText, InputSearch)**
  - Changed intent prop values from "error" and "warning" to "negative" and "notice".

- **Updated InputSearch component:**
  - Removed sdsStage prop.
  - userInput stage is now automatically set if the InputSearch has a value.

- **Updated NavigationJumpTo component:**
  - Removed IndicatorColor prop.
  - The indicator color is now hardcoded to accent?.foregroundActive.

# [20.8.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@20.7.0...@czi-sds/components@20.8.0) (2024-08-22)

### Bug Fixes

- **complexfilter:** fixes infinite re-render issue for SSR hydration ([#828](https://github.com/chanzuckerberg/sci-components/issues/828)) ([67494ef](https://github.com/chanzuckerberg/sci-components/commit/67494ef835c1a72268d5c7535680e1c56570b199))
- **rollup:** add "use client;" banner on top of rollup outputs to fix the sds error with nextjs ([#831](https://github.com/chanzuckerberg/sci-components/issues/831)) ([70844df](https://github.com/chanzuckerberg/sci-components/commit/70844df01919e27c8dba29a988da379ff5b9e70a))

### Features

- Add icons ([#830](https://github.com/chanzuckerberg/sci-components/issues/830)) ([ec6f65b](https://github.com/chanzuckerberg/sci-components/commit/ec6f65bd88a8f8734bd96eb5d26995d20b687e52))

# [20.7.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@20.1.2...@czi-sds/components@20.7.0) (2024-08-08)

### Bug Fixes

- **a11y:** fix a11y issues ([#787](https://github.com/chanzuckerberg/sci-components/issues/787)) ([e337899](https://github.com/chanzuckerberg/sci-components/commit/e3378997ec2aaf8c4a2d765870668b86461be01c))
- **complexfilter:** fix prop propagation ([7530284](https://github.com/chanzuckerberg/sci-components/commit/7530284831aec9d62c67b938303eb7f88f775158))
- **complexfilter:** fix re-rendering bug ([#824](https://github.com/chanzuckerberg/sci-components/issues/824)) ([0692409](https://github.com/chanzuckerberg/sci-components/commit/06924094808ad05e3888507f634fb6c293df007c))
- **dropdown:** fix props propagating ([#774](https://github.com/chanzuckerberg/sci-components/issues/774)) ([c42970a](https://github.com/chanzuckerberg/sci-components/commit/c42970a2270c5c6c1dda40422cb7eeee9b4b2f5e))

### Features

- **complexfilter:** add shouldisTriggerChangeOnOptionClick to complexFilter and ([#772](https://github.com/chanzuckerberg/sci-components/issues/772)) ([038ad54](https://github.com/chanzuckerberg/sci-components/commit/038ad542a91b05b06af5b77dff0a644a509f0cc0))
- **rotateleft and rotateright:** add small icons for RotateLeft and RotateRight ([#781](https://github.com/chanzuckerberg/sci-components/issues/781)) ([96a2af1](https://github.com/chanzuckerberg/sci-components/commit/96a2af14747a5413c1bbd45ad45c35a10d52f76d))

# [20.6.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@20.1.2...@czi-sds/components@20.6.0) (2024-07-12)

### Bug Fixes

- **a11y:** fix a11y issues ([#787](https://github.com/chanzuckerberg/sci-components/issues/787)) ([e337899](https://github.com/chanzuckerberg/sci-components/commit/e3378997ec2aaf8c4a2d765870668b86461be01c))
- **complexfilter:** fix prop propagation ([7530284](https://github.com/chanzuckerberg/sci-components/commit/7530284831aec9d62c67b938303eb7f88f775158))
- **dropdown:** fix props propagating ([#774](https://github.com/chanzuckerberg/sci-components/issues/774)) ([c42970a](https://github.com/chanzuckerberg/sci-components/commit/c42970a2270c5c6c1dda40422cb7eeee9b4b2f5e))

### Features

- **complexfilter:** add shouldisTriggerChangeOnOptionClick to complexFilter and ([#772](https://github.com/chanzuckerberg/sci-components/issues/772)) ([038ad54](https://github.com/chanzuckerberg/sci-components/commit/038ad542a91b05b06af5b77dff0a644a509f0cc0))
- **rotateleft and rotateright:** add small icons for RotateLeft and RotateRight ([#781](https://github.com/chanzuckerberg/sci-components/issues/781)) ([96a2af1](https://github.com/chanzuckerberg/sci-components/commit/96a2af14747a5413c1bbd45ad45c35a10d52f76d))

# [20.5.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@20.0.1...@czi-sds/components@20.5.0) (2024-06-17)

### Bug Fixes

- **autocomplete:** fix controlled open state ([#767](https://github.com/chanzuckerberg/sci-components/issues/767)) ([6a77a3d](https://github.com/chanzuckerberg/sci-components/commit/6a77a3d49f2313ed569d1916ad58b1abfa68b935))
- **complexfilter:** fix prop propagation ([7530284](https://github.com/chanzuckerberg/sci-components/commit/7530284831aec9d62c67b938303eb7f88f775158))
- **dropdown:** fix props propagating ([#774](https://github.com/chanzuckerberg/sci-components/issues/774)) ([c42970a](https://github.com/chanzuckerberg/sci-components/commit/c42970a2270c5c6c1dda40422cb7eeee9b4b2f5e))
- **sdstheme:** fix SDS Theme backward compatibility ([#770](https://github.com/chanzuckerberg/sci-components/issues/770)) ([860283f](https://github.com/chanzuckerberg/sci-components/commit/860283fefda3664b34685c5d0e52e9c87d3f069d))

### Features

- **Button:** figma refactor button ([#761](https://github.com/chanzuckerberg/sci-components/issues/761)) ([199bc4c](https://github.com/chanzuckerberg/sci-components/commit/199bc4c03f7366e0e6bff79575bc727708f9ac57))
- **complexfilter:** add shouldisTriggerChangeOnOptionClick to complexFilter and ([#772](https://github.com/chanzuckerberg/sci-components/issues/772)) ([038ad54](https://github.com/chanzuckerberg/sci-components/commit/038ad542a91b05b06af5b77dff0a644a509f0cc0))
- **rotateleft and rotateright:** add small icons for RotateLeft and RotateRight ([#781](https://github.com/chanzuckerberg/sci-components/issues/781)) ([96a2af1](https://github.com/chanzuckerberg/sci-components/commit/96a2af14747a5413c1bbd45ad45c35a10d52f76d))

# [20.4.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@20.1.2...@czi-sds/components@20.4.0) (2024-05-10)

### Bug Fixes

- **complexfilter:** fix prop propagation ([7530284](https://github.com/chanzuckerberg/sci-components/commit/7530284831aec9d62c67b938303eb7f88f775158))
- **dropdown:** fix props propagating ([#774](https://github.com/chanzuckerberg/sci-components/issues/774)) ([c42970a](https://github.com/chanzuckerberg/sci-components/commit/c42970a2270c5c6c1dda40422cb7eeee9b4b2f5e))

### Features

- **complexfilter:** add shouldisTriggerChangeOnOptionClick to complexFilter and ([#772](https://github.com/chanzuckerberg/sci-components/issues/772)) ([038ad54](https://github.com/chanzuckerberg/sci-components/commit/038ad542a91b05b06af5b77dff0a644a509f0cc0))

# [20.3.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@20.1.2...@czi-sds/components@20.3.0) (2024-05-10)

### Bug Fixes

- **dropdown:** fix props propagating ([#774](https://github.com/chanzuckerberg/sci-components/issues/774)) ([c42970a](https://github.com/chanzuckerberg/sci-components/commit/c42970a2270c5c6c1dda40422cb7eeee9b4b2f5e))

### Features

- **complexfilter:** add shouldisTriggerChangeOnOptionClick to complexFilter and ([#772](https://github.com/chanzuckerberg/sci-components/issues/772)) ([038ad54](https://github.com/chanzuckerberg/sci-components/commit/038ad542a91b05b06af5b77dff0a644a509f0cc0))

# [20.2.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@20.1.2...@czi-sds/components@20.2.0) (2024-05-09)

### Features

- **complexfilter:** add shouldisTriggerChangeOnOptionClick to complexFilter and ([#772](https://github.com/chanzuckerberg/sci-components/issues/772)) ([038ad54](https://github.com/chanzuckerberg/sci-components/commit/038ad542a91b05b06af5b77dff0a644a509f0cc0))

## [20.1.2](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@20.1.0...@czi-sds/components@20.1.2) (2024-05-03)

### Bug Fixes

- **autocomplete:** fix controlled open state ([#767](https://github.com/chanzuckerberg/sci-components/issues/767)) ([6a77a3d](https://github.com/chanzuckerberg/sci-components/commit/6a77a3d49f2313ed569d1916ad58b1abfa68b935))
- **sdstheme:** fix SDS Theme backward compatibility ([#770](https://github.com/chanzuckerberg/sci-components/issues/770)) ([860283f](https://github.com/chanzuckerberg/sci-components/commit/860283fefda3664b34685c5d0e52e9c87d3f069d))

## [20.1.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@20.1.0...@czi-sds/components@20.1.1) (2024-05-02)

### Bug Fixes

- **autocomplete:** fix controlled open state ([#767](https://github.com/chanzuckerberg/sci-components/issues/767)) ([6a77a3d](https://github.com/chanzuckerberg/sci-components/commit/6a77a3d49f2313ed569d1916ad58b1abfa68b935))

# [20.1.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@20.0.1...@czi-sds/components@20.1.0) (2024-05-01)

### Bug Fixes

- **build:** fix variables file ([364a774](https://github.com/chanzuckerberg/sci-components/commit/364a774131d14daf5fe603a983155373defde212))
- **designtokens:** fix sds border design tokens ([0bb69bd](https://github.com/chanzuckerberg/sci-components/commit/0bb69bd91bae8ab5e0722b2cc25188ba6d5cda09))
- **styles:** remove style-dictionary files ([129dcf1](https://github.com/chanzuckerberg/sci-components/commit/129dcf16507cdaf9da04190fbad1a1ae01e989a4))

### Features

- **Button:** figma refactor button ([#761](https://github.com/chanzuckerberg/sci-components/issues/761)) ([199bc4c](https://github.com/chanzuckerberg/sci-components/commit/199bc4c03f7366e0e6bff79575bc727708f9ac57))

## [20.0.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@20.0.0...@czi-sds/components@20.0.1) (2024-04-15)

### Bug Fixes

- **icons:** fix icons' relative paths ([b84bb0e](https://github.com/chanzuckerberg/sci-components/commit/b84bb0e625754a5c02f910c0c40b8ff2502a8ae9))

# [20.0.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@19.4.0...@czi-sds/components@20.0.0) (2024-04-11)

### DefaultTheme and Design Tokens

All design tokens have been updated to the latest values based on the Figma Refactor outputs. Token names have been changed to reflect the new semantic structure. DefaultTheme has been created based on new design tokens, and it's ready to implement a multi-theme approach.

<details><summary>Borders</summary>
<p>

| CSS Variable                  | SASS Variable                | Value                |
| ----------------------------- | ---------------------------- | -------------------- |
| --sds-border-negative-default | $sds-border-negative-default | `1px solid #dc132c`  |
| --sds-border-base-divider     | $sds-border-base-divider     | `1px solid #eaeaea`  |
| --sds-border-base-table       | $sds-border-base-table       | `1px solid #cccccc`  |
| --sds-border-base-disabled    | $sds-border-base-disabled    | `1px solid #cccccc`  |
| --sds-border-base-default     | $sds-border-base-default     | `1px solid #999999`  |
| --sds-border-base-black       | $sds-border-base-black       | `1px dashed #000000` |
| --sds-border-base-hover       | $sds-border-base-hover       | `1px dashed #000000` |
| --sds-border-base-dashed      | $sds-border-base-dashed      | `1px dashed #999999` |
| --sds-border-link-dashed      | $sds-border-link-dashed      | `1px dashed`         |
| --sds-border-link-solid       | $sds-border-link-solid       | `1px solid`          |
| --sds-border-accent-disabled  | $sds-border-accent-disabled  | `1px solid #a6c9ff`  |
| --sds-border-accent-default   | $sds-border-accent-default   | `1px solid #0b68f8`  |
| --sds-border-accent-hover     | $sds-border-accent-hover     | `1px solid #0142a4`  |
| --sds-border-accent-dashed    | $sds-border-accent-dashed    | `1px dashed #0b68f8` |
| --sds-border-info-default     | $sds-border-info-default     | `1px solid #0b68f8`  |
| --sds-border-beta-default     | $sds-border-beta-default     | `1px solid #7a41ce`  |
| --sds-border-positive-default | $sds-border-positive-default | `1px solid #3cb371`  |
| --sds-border-notice-default   | $sds-border-notice-default   | `1px solid #f5a623`  |
| --sds-border-neutral-default  | $sds-border-neutral-default  | `1px solid #999999`  |
| --sds-border-none             | $sds-border-none             | `none`               |

</p>
</details>

<details><summary>Primitive Colors</summary>
<p>

| CSS Variable                       | SASS Variable                     | Value                 |
| ---------------------------------- | --------------------------------- | --------------------- |
| --sds-color-primitive-common-black | $sds-color-primitive-common-black | `#000000`             |
| --sds-color-primitive-common-white | $sds-color-primitive-common-white | `#ffffff`             |
| --sds-color-primitive-blue-100     | $sds-color-primitive-blue-100     | `#f5f9ff`             |
| --sds-color-primitive-blue-200     | $sds-color-primitive-blue-200     | `#e9f1ff`             |
| --sds-color-primitive-blue-300     | $sds-color-primitive-blue-300     | `#a6c9ff`             |
| --sds-color-primitive-blue-400     | $sds-color-primitive-blue-400     | `#0b68f8`             |
| --sds-color-primitive-blue-500     | $sds-color-primitive-blue-500     | `#0142a4`             |
| --sds-color-primitive-blue-600     | $sds-color-primitive-blue-600     | `#002660`             |
| --sds-color-primitive-gray-100     | $sds-color-primitive-gray-100     | `#f8f8f8`             |
| --sds-color-primitive-gray-200     | $sds-color-primitive-gray-200     | `#eaeaea`             |
| --sds-color-primitive-gray-300     | $sds-color-primitive-gray-300     | `#cccccc`             |
| --sds-color-primitive-gray-400     | $sds-color-primitive-gray-400     | `#999999`             |
| --sds-color-primitive-gray-500     | $sds-color-primitive-gray-500     | `#767676`             |
| --sds-color-primitive-gray-600     | $sds-color-primitive-gray-600     | `#545454`             |
| --sds-color-primitive-green-100    | $sds-color-primitive-green-100    | `#ecf5f0`             |
| --sds-color-primitive-green-200    | $sds-color-primitive-green-200    | `#e6f7ed`             |
| --sds-color-primitive-green-400    | $sds-color-primitive-green-400    | `#3cb371`             |
| --sds-color-primitive-green-500    | $sds-color-primitive-green-500    | `#349a61`             |
| --sds-color-primitive-green-600    | $sds-color-primitive-green-600    | `#1c7f48`             |
| --sds-color-primitive-purple-100   | $sds-color-primitive-purple-100   | `#f4f0f9`             |
| --sds-color-primitive-purple-200   | $sds-color-primitive-purple-200   | `#f0ebf6`             |
| --sds-color-primitive-purple-400   | $sds-color-primitive-purple-400   | `#7a41ce`             |
| --sds-color-primitive-purple-500   | $sds-color-primitive-purple-500   | `#703cbe`             |
| --sds-color-primitive-purple-600   | $sds-color-primitive-purple-600   | `#693bac`             |
| --sds-color-primitive-red-100      | $sds-color-primitive-red-100      | `#fef2f2`             |
| --sds-color-primitive-red-200      | $sds-color-primitive-red-200      | `#f8e8e8`             |
| --sds-color-primitive-red-400      | $sds-color-primitive-red-400      | `#dc132c`             |
| --sds-color-primitive-red-500      | $sds-color-primitive-red-500      | `#c61128`             |
| --sds-color-primitive-red-600      | $sds-color-primitive-red-600      | `#b70016`             |
| --sds-color-primitive-yellow-100   | $sds-color-primitive-yellow-100   | `#fcf6ec`             |
| --sds-color-primitive-yellow-200   | $sds-color-primitive-yellow-200   | `#fff3e1`             |
| --sds-color-primitive-yellow-400   | $sds-color-primitive-yellow-400   | `#f5a623`             |
| --sds-color-primitive-yellow-500   | $sds-color-primitive-yellow-500   | `#d8921f`             |
| --sds-color-primitive-yellow-600   | $sds-color-primitive-yellow-600   | `#946314`             |
| --sds-color-primitive-overlay-100  | $sds-color-primitive-overlay-100  | `rgba(0, 0, 0, 0.08)` |
| --sds-color-primitive-overlay-200  | $sds-color-primitive-overlay-200  | `rgba(0, 0, 0, 0.03)` |

</p>
</details>

<details><summary>Semantic Colors</summary>
<p>

| CSS Variable                                          | SASS Variable                                        | Value     |
| ----------------------------------------------------- | ---------------------------------------------------- | --------- |
| --sds-color-semantic-text-base-primary                | $sds-color-semantic-text-base-primary                | `#000000` |
| --sds-color-semantic-text-base-secondary              | $sds-color-semantic-text-base-secondary              | `#767676` |
| --sds-color-semantic-text-base-disabled               | $sds-color-semantic-text-base-disabled               | `#cccccc` |
| --sds-color-semantic-text-base-on-fill                | $sds-color-semantic-text-base-on-fill                | `#ffffff` |
| --sds-color-semantic-text-base-on-fill-disabled       | $sds-color-semantic-text-base-on-fill-disabled       | `#999999` |
| --sds-color-semantic-text-base-accent                 | $sds-color-semantic-text-base-accent                 | `#002660` |
| --sds-color-semantic-text-action-default              | $sds-color-semantic-text-action-default              | `#0b68f8` |
| --sds-color-semantic-text-action-hover                | $sds-color-semantic-text-action-hover                | `#0142a4` |
| --sds-color-semantic-text-action-pressed              | $sds-color-semantic-text-action-pressed              | `#002660` |
| --sds-color-semantic-text-beta                        | $sds-color-semantic-text-beta                        | `#693bac` |
| --sds-color-semantic-text-info                        | $sds-color-semantic-text-info                        | `#002660` |
| --sds-color-semantic-text-negative                    | $sds-color-semantic-text-negative                    | `#b70016` |
| --sds-color-semantic-text-neutral                     | $sds-color-semantic-text-neutral                     | `#545454` |
| --sds-color-semantic-text-notice                      | $sds-color-semantic-text-notice                      | `#946314` |
| --sds-color-semantic-text-positive                    | $sds-color-semantic-text-positive                    | `#1c7f48` |
| --sds-color-semantic-component-base-fill              | $sds-color-semantic-component-base-fill              | `#ffffff` |
| --sds-color-semantic-component-base-fill-hover        | $sds-color-semantic-component-base-fill-hover        | `#f8f8f8` |
| --sds-color-semantic-component-base-fill-pressed      | $sds-color-semantic-component-base-fill-pressed      | `#f8f8f8` |
| --sds-color-semantic-component-base-fill-open         | $sds-color-semantic-component-base-fill-open         | `#f8f8f8` |
| --sds-color-semantic-component-base-fill-selected     | $sds-color-semantic-component-base-fill-selected     | `#000000` |
| --sds-color-semantic-component-base-fill-disabled     | $sds-color-semantic-component-base-fill-disabled     | `#cccccc` |
| --sds-color-semantic-component-base-on-fill-disabled  | $sds-color-semantic-component-base-on-fill-disabled  | `#999999` |
| --sds-color-semantic-component-base-surface           | $sds-color-semantic-component-base-surface           | `#ffffff` |
| --sds-color-semantic-component-base-surface-primary   | $sds-color-semantic-component-base-surface-primary   | `#ffffff` |
| --sds-color-semantic-component-base-surface-secondary | $sds-color-semantic-component-base-surface-secondary | `#f8f8f8` |
| --sds-color-semantic-component-base-surface-tertiary  | $sds-color-semantic-component-base-surface-tertiary  | `#eaeaea` |
| --sds-color-semantic-component-base-divider           | $sds-color-semantic-component-base-divider           | `#eaeaea` |
| --sds-color-semantic-component-base-border            | $sds-color-semantic-component-base-border            | `#999999` |
| --sds-color-semantic-component-base-border-hover      | $sds-color-semantic-component-base-border-hover      | `#000000` |
| --sds-color-semantic-component-base-border-disabled   | $sds-color-semantic-component-base-border-disabled   | `#cccccc` |
| --sds-color-semantic-component-base-icon              | $sds-color-semantic-component-base-icon              | `#767676` |
| --sds-color-semantic-component-base-icon-hover        | $sds-color-semantic-component-base-icon-hover        | `#000000` |
| --sds-color-semantic-component-base-icon-pressed      | $sds-color-semantic-component-base-icon-pressed      | `#000000` |
| --sds-color-semantic-component-base-icon-disabled     | $sds-color-semantic-component-base-icon-disabled     | `#cccccc` |
| --sds-color-semantic-component-accent-fill            | $sds-color-semantic-component-accent-fill            | `#0b68f8` |
| --sds-color-semantic-component-accent-fill-hover      | $sds-color-semantic-component-accent-fill-hover      | `#0142a4` |
| --sds-color-semantic-component-accent-fill-pressed    | $sds-color-semantic-component-accent-fill-pressed    | `#002660` |
| --sds-color-semantic-component-accent-fill-on-fill    | $sds-color-semantic-component-accent-fill-on-fill    | `#ffffff` |
| --sds-color-semantic-component-accent-fill-disabled   | $sds-color-semantic-component-accent-fill-disabled   | `#a6c9ff` |
| --sds-color-semantic-component-accent-surface         | $sds-color-semantic-component-accent-surface         | `#e9f1ff` |
| --sds-color-semantic-component-accent-border          | $sds-color-semantic-component-accent-border          | `#0b68f8` |
| --sds-color-semantic-component-accent-border-hover    | $sds-color-semantic-component-accent-border-hover    | `#0142a4` |
| --sds-color-semantic-component-accent-border-open     | $sds-color-semantic-component-accent-border-open     | `#0b68f8` |
| --sds-color-semantic-component-accent-border-focus    | $sds-color-semantic-component-accent-border-focus    | `#0b68f8` |
| --sds-color-semantic-component-accent-border-selected | $sds-color-semantic-component-accent-border-selected | `#0b68f8` |
| --sds-color-semantic-component-accent-border-disabled | $sds-color-semantic-component-accent-border-disabled | `#a6c9ff` |
| --sds-color-semantic-component-accent-icon            | $sds-color-semantic-component-accent-icon            | `#0b68f8` |
| --sds-color-semantic-component-beta-fill              | $sds-color-semantic-component-beta-fill              | `#7a41ce` |
| --sds-color-semantic-component-beta-fill-hover        | $sds-color-semantic-component-beta-fill-hover        | `#703cbe` |
| --sds-color-semantic-component-beta-fill-pressed      | $sds-color-semantic-component-beta-fill-pressed      | `#693bac` |
| --sds-color-semantic-component-beta-fill-on-fill      | $sds-color-semantic-component-beta-fill-on-fill      | `#ffffff` |
| --sds-color-semantic-component-beta-surface           | $sds-color-semantic-component-beta-surface           | `#f0ebf6` |
| --sds-color-semantic-component-beta-border            | $sds-color-semantic-component-beta-border            | `#7a41ce` |
| --sds-color-semantic-component-beta-icon              | $sds-color-semantic-component-beta-icon              | `#7a41ce` |
| --sds-color-semantic-component-info-fill              | $sds-color-semantic-component-info-fill              | `#0b68f8` |
| --sds-color-semantic-component-info-fill-hover        | $sds-color-semantic-component-info-fill-hover        | `#0142a4` |
| --sds-color-semantic-component-info-fill-pressed      | $sds-color-semantic-component-info-fill-pressed      | `#002660` |
| --sds-color-semantic-component-info-fill-on-fill      | $sds-color-semantic-component-info-fill-on-fill      | `#ffffff` |
| --sds-color-semantic-component-info-surface           | $sds-color-semantic-component-info-surface           | `#e9f1ff` |
| --sds-color-semantic-component-info-border            | $sds-color-semantic-component-info-border            | `#0b68f8` |
| --sds-color-semantic-component-info-icon              | $sds-color-semantic-component-info-icon              | `#0b68f8` |
| --sds-color-semantic-component-negative-fill          | $sds-color-semantic-component-negative-fill          | `#dc132c` |
| --sds-color-semantic-component-negative-fill-hover    | $sds-color-semantic-component-negative-fill-hover    | `#c61128` |
| --sds-color-semantic-component-negative-fill-pressed  | $sds-color-semantic-component-negative-fill-pressed  | `#b70016` |
| --sds-color-semantic-component-negative-fill-on-fill  | $sds-color-semantic-component-negative-fill-on-fill  | `#ffffff` |
| --sds-color-semantic-component-negative-surface       | $sds-color-semantic-component-negative-surface       | `#f8e8e8` |
| --sds-color-semantic-component-negative-border        | $sds-color-semantic-component-negative-border        | `#dc132c` |
| --sds-color-semantic-component-negative-icon          | $sds-color-semantic-component-negative-icon          | `#dc132c` |
| --sds-color-semantic-component-neutral-fill           | $sds-color-semantic-component-neutral-fill           | `#999999` |
| --sds-color-semantic-component-neutral-fill-hover     | $sds-color-semantic-component-neutral-fill-hover     | `#767676` |
| --sds-color-semantic-component-neutral-fill-pressed   | $sds-color-semantic-component-neutral-fill-pressed   | `#545454` |
| --sds-color-semantic-component-neutral-fill-on-fill   | $sds-color-semantic-component-neutral-fill-on-fill   | `#ffffff` |
| --sds-color-semantic-component-neutral-surface        | $sds-color-semantic-component-neutral-surface        | `#eaeaea` |
| --sds-color-semantic-component-neutral-border         | $sds-color-semantic-component-neutral-border         | `#999999` |
| --sds-color-semantic-component-neutral-icon           | $sds-color-semantic-component-neutral-icon           | `#999999` |
| --sds-color-semantic-component-notice-fill            | $sds-color-semantic-component-notice-fill            | `#f5a623` |
| --sds-color-semantic-component-notice-fill-hover      | $sds-color-semantic-component-notice-fill-hover      | `#d8921f` |
| --sds-color-semantic-component-notice-fill-pressed    | $sds-color-semantic-component-notice-fill-pressed    | `#946314` |
| --sds-color-semantic-component-notice-fill-on-fill    | $sds-color-semantic-component-notice-fill-on-fill    | `#ffffff` |
| --sds-color-semantic-component-notice-surface         | $sds-color-semantic-component-notice-surface         | `#fff3e1` |
| --sds-color-semantic-component-notice-border          | $sds-color-semantic-component-notice-border          | `#f5a623` |
| --sds-color-semantic-component-notice-icon            | $sds-color-semantic-component-notice-icon            | `#f5a623` |
| --sds-color-semantic-component-positive-fill          | $sds-color-semantic-component-positive-fill          | `#3cb371` |
| --sds-color-semantic-component-positive-fill-hover    | $sds-color-semantic-component-positive-fill-hover    | `#349a61` |
| --sds-color-semantic-component-positive-fill-pressed  | $sds-color-semantic-component-positive-fill-pressed  | `#1c7f48` |
| --sds-color-semantic-component-positive-fill-on-fill  | $sds-color-semantic-component-positive-fill-on-fill  | `#ffffff` |
| --sds-color-semantic-component-positive-surface       | $sds-color-semantic-component-positive-surface       | `#e6f7ed` |
| --sds-color-semantic-component-positive-border        | $sds-color-semantic-component-positive-border        | `#3cb371` |
| --sds-color-semantic-component-positive-icon          | $sds-color-semantic-component-positive-icon          | `#3cb371` |

</p>
</details>

<details><summary>Corners</summary>
<p>

| CSS Variable      | SASS Variable    | Value  |
| ----------------- | ---------------- | ------ |
| --sds-corner-l    | $sds-corner-l    | `20px` |
| --sds-corner-m    | $sds-corner-m    | `4px`  |
| --sds-corner-s    | $sds-corner-s    | `2px`  |
| --sds-corner-none | $sds-corner-none | `0px`  |

</p>
</details>

<details><summary>Shadows</summary>
<p>

| CSS Variable           | SASS Variable         | Value                                                                       |
| ---------------------- | --------------------- | --------------------------------------------------------------------------- |
| --sds-drop-shadow-l    | $sds-drop-shadow-l    | `0px 2px 12px 0px rgba(0, 0, 0, 0.3)`                                       |
| --sds-drop-shadow-m    | $sds-drop-shadow-m    | `0px 2px 10px 0px rgba(0, 0, 0, 0.15), 0px 2px 4px 0px rgba(0, 0, 0, 0.15)` |
| --sds-drop-shadow-s    | $sds-drop-shadow-s    | `0px 2px 4px 0px rgba(0, 0, 0, 0.25)`                                       |
| --sds-drop-shadow-none | $sds-drop-shadow-none | `none`                                                                      |

</p>
</details>

<details><summary>Fonts</summary>
<p>

| CSS Variable                                   | SASS Variable                                 | Value                                      |
| ---------------------------------------------- | --------------------------------------------- | ------------------------------------------ |
| --sds-font-color                               | $sds-font-color                               | `black`                                    |
| --sds-font-font-family-body                    | $sds-font-font-family-body                    | `"Inter", sans-serif`                      |
| --sds-font-font-family-caps                    | $sds-font-font-family-caps                    | `"Inter", sans-serif`                      |
| --sds-font-font-family-code                    | $sds-font-font-family-code                    | `"IBM Plex Mono", monospace`               |
| --sds-font-font-family-header                  | $sds-font-font-family-header                  | `"Inter", sans-serif`                      |
| --sds-font-font-family-tabular                 | $sds-font-font-family-tabular                 | `"Inter", sans-serif`                      |
| --sds-font-body-xxxs-400-font                  | $sds-font-body-xxxs-400-font                  | `400 11px/16px "Inter", sans-serif`        |
| --sds-font-body-xxxs-400-letter-spacing        | $sds-font-body-xxxs-400-letter-spacing        | `0.1px`                                    |
| --sds-font-body-xxxs-600-font                  | $sds-font-body-xxxs-600-font                  | `600 11px/16px "Inter", sans-serif`        |
| --sds-font-body-xxxs-600-letter-spacing        | $sds-font-body-xxxs-600-letter-spacing        | `0.1px`                                    |
| --sds-font-body-xxs-400-font                   | $sds-font-body-xxs-400-font                   | `400 12px/18px "Inter", sans-serif`        |
| --sds-font-body-xxs-400-letter-spacing         | $sds-font-body-xxs-400-letter-spacing         | `0.1px`                                    |
| --sds-font-body-xxs-600-font                   | $sds-font-body-xxs-600-font                   | `600 12px/18px "Inter", sans-serif`        |
| --sds-font-body-xxs-600-letter-spacing         | $sds-font-body-xxs-600-letter-spacing         | `0.1px`                                    |
| --sds-font-body-xs-400-font                    | $sds-font-body-xs-400-font                    | `400 13px/20px "Inter", sans-serif`        |
| --sds-font-body-xs-400-letter-spacing          | $sds-font-body-xs-400-letter-spacing          | `0.08px`                                   |
| --sds-font-body-xs-600-font                    | $sds-font-body-xs-600-font                    | `600 13px/20px "Inter", sans-serif`        |
| --sds-font-body-xs-600-letter-spacing          | $sds-font-body-xs-600-letter-spacing          | `0.08px`                                   |
| --sds-font-body-s-400-font                     | $sds-font-body-s-400-font                     | `400 14px/24px "Inter", sans-serif`        |
| --sds-font-body-s-400-letter-spacing           | $sds-font-body-s-400-letter-spacing           | `0.08px`                                   |
| --sds-font-body-s-600-font                     | $sds-font-body-s-600-font                     | `600 14px/24px "Inter", sans-serif`        |
| --sds-font-body-s-600-letter-spacing           | $sds-font-body-s-600-letter-spacing           | `0.08px`                                   |
| --sds-font-body-m-400-font                     | $sds-font-body-m-400-font                     | `400 16px/26px "Inter", sans-serif`        |
| --sds-font-body-m-400-letter-spacing           | $sds-font-body-m-400-letter-spacing           | `0px`                                      |
| --sds-font-body-m-600-font                     | $sds-font-body-m-600-font                     | `600 16px/26px "Inter", sans-serif`        |
| --sds-font-body-m-600-letter-spacing           | $sds-font-body-m-600-letter-spacing           | `0px`                                      |
| --sds-font-body-l-400-font                     | $sds-font-body-l-400-font                     | `400 18px/28px "Inter", sans-serif`        |
| --sds-font-body-l-400-letter-spacing           | $sds-font-body-l-400-letter-spacing           | `0px`                                      |
| --sds-font-body-l-600-font                     | $sds-font-body-l-600-font                     | `600 18px/28px "Inter", sans-serif`        |
| --sds-font-body-l-600-letter-spacing           | $sds-font-body-l-600-letter-spacing           | `0px`                                      |
| --sds-font-caps-xxxxs-600-font                 | $sds-font-caps-xxxxs-600-font                 | `600 10px/14px "Inter", sans-serif`        |
| --sds-font-caps-xxxxs-600-letter-spacing       | $sds-font-caps-xxxxs-600-letter-spacing       | `0.5px`                                    |
| --sds-font-caps-xxxxs-600-text-transform       | $sds-font-caps-xxxxs-600-text-transform       | `uppercase`                                |
| --sds-font-caps-xxxs-600-font                  | $sds-font-caps-xxxs-600-font                  | `600 11px/16px "Inter", sans-serif`        |
| --sds-font-caps-xxxs-600-letter-spacing        | $sds-font-caps-xxxs-600-letter-spacing        | `0.5px`                                    |
| --sds-font-caps-xxxs-600-text-transform        | $sds-font-caps-xxxs-600-text-transform        | `uppercase`                                |
| --sds-font-caps-xxs-600-font                   | $sds-font-caps-xxs-600-font                   | `600 12px/18px "Inter", sans-serif`        |
| --sds-font-caps-xxs-600-letter-spacing         | $sds-font-caps-xxs-600-letter-spacing         | `0.5px`                                    |
| --sds-font-caps-xxs-600-text-transform         | $sds-font-caps-xxs-600-text-transform         | `uppercase`                                |
| --sds-font-header-xxxs-600-font                | $sds-font-header-xxxs-600-font                | `600 11px/16px "Inter", sans-serif`        |
| --sds-font-header-xxxs-600-letter-spacing      | $sds-font-header-xxxs-600-letter-spacing      | `0.1px`                                    |
| --sds-font-header-xxs-600-font                 | $sds-font-header-xxs-600-font                 | `600 12px/18px "Inter", sans-serif`        |
| --sds-font-header-xxs-600-letter-spacing       | $sds-font-header-xxs-600-letter-spacing       | `0.1px`                                    |
| --sds-font-header-xs-600-font                  | $sds-font-header-xs-600-font                  | `600 13px/18px "Inter", sans-serif`        |
| --sds-font-header-xs-600-letter-spacing        | $sds-font-header-xs-600-letter-spacing        | `0.08px`                                   |
| --sds-font-header-s-600-font                   | $sds-font-header-s-600-font                   | `600 14px/20px "Inter", sans-serif`        |
| --sds-font-header-s-600-letter-spacing         | $sds-font-header-s-600-letter-spacing         | `0.08px`                                   |
| --sds-font-header-m-600-font                   | $sds-font-header-m-600-font                   | `600 16px/22px "Inter", sans-serif`        |
| --sds-font-header-m-600-letter-spacing         | $sds-font-header-m-600-letter-spacing         | `0px`                                      |
| --sds-font-header-l-600-font                   | $sds-font-header-l-600-font                   | `600 18px/24px "Inter", sans-serif`        |
| --sds-font-header-l-600-letter-spacing         | $sds-font-header-l-600-letter-spacing         | `0px`                                      |
| --sds-font-header-xl-600-font                  | $sds-font-header-xl-600-font                  | `600 22px/30px "Inter", sans-serif`        |
| --sds-font-header-xl-600-letter-spacing        | $sds-font-header-xl-600-letter-spacing        | `0px`                                      |
| --sds-font-header-xxl-600-font                 | $sds-font-header-xxl-600-font                 | `600 26px/34px "Inter", sans-serif`        |
| --sds-font-header-xxl-600-letter-spacing       | $sds-font-header-xxl-600-letter-spacing       | `0px`                                      |
| --sds-font-tabular-xs-400-font                 | $sds-font-tabular-xs-400-font                 | `400 13px/20px "Inter", sans-serif`        |
| --sds-font-tabular-xs-400-font-variant-numeric | $sds-font-tabular-xs-400-font-variant-numeric | `tabular-nums`                             |
| --sds-font-tabular-xs-400-letter-spacing       | $sds-font-tabular-xs-400-letter-spacing       | `0px`                                      |
| --sds-font-tabular-xs-600-font                 | $sds-font-tabular-xs-600-font                 | `600 13px/20px "Inter", sans-serif`        |
| --sds-font-tabular-xs-600-font-variant-numeric | $sds-font-tabular-xs-600-font-variant-numeric | `tabular-nums`                             |
| --sds-font-tabular-xs-600-letter-spacing       | $sds-font-tabular-xs-600-letter-spacing       | `0px`                                      |
| --sds-font-tabular-s-400-font                  | $sds-font-tabular-s-400-font                  | `400 14px/24px "Inter", sans-serif`        |
| --sds-font-tabular-s-400-font-variant-numeric  | $sds-font-tabular-s-400-font-variant-numeric  | `tabular-nums`                             |
| --sds-font-tabular-s-400-letter-spacing        | $sds-font-tabular-s-400-letter-spacing        | `0px`                                      |
| --sds-font-tabular-s-600-font                  | $sds-font-tabular-s-600-font                  | `600 14px/24px "Inter", sans-serif`        |
| --sds-font-tabular-s-600-font-variant-numeric  | $sds-font-tabular-s-600-font-variant-numeric  | `tabular-nums`                             |
| --sds-font-tabular-s-600-letter-spacing        | $sds-font-tabular-s-600-letter-spacing        | `0px`                                      |
| --sds-font-code-xs-400-font                    | $sds-font-code-xs-400-font                    | `400 13px/20px "IBM Plex Mono", monospace` |
| --sds-font-code-xs-400-letter-spacing          | $sds-font-code-xs-400-letter-spacing          | `0px`                                      |
| --sds-font-code-xs-600-font                    | $sds-font-code-xs-600-font                    | `600 13px/20px "IBM Plex Mono", monospace` |
| --sds-font-code-xs-600-letter-spacing          | $sds-font-code-xs-600-letter-spacing          | `0px`                                      |
| --sds-font-code-s-400-font                     | $sds-font-code-s-400-font                     | `400 14px/24px "IBM Plex Mono", monospace` |
| --sds-font-code-s-400-letter-spacing           | $sds-font-code-s-400-letter-spacing           | `0px`                                      |
| --sds-font-code-s-600-font                     | $sds-font-code-s-600-font                     | `600 14px/24px "IBM Plex Mono", monospace` |
| --sds-font-code-s-600-letter-spacing           | $sds-font-code-s-600-letter-spacing           | `0px`                                      |

</p>
</details>

<details><summary>Icon Sizes</summary>
<p>

| CSS Variable                 | SASS Variable               | Value  |
| ---------------------------- | --------------------------- | ------ |
| --sds-icon-size-input-height | $sds-icon-size-input-height | `16px` |
| --sds-icon-size-input-width  | $sds-icon-size-input-width  | `16px` |
| --sds-icon-size-xs-height    | $sds-icon-size-xs-height    | `12px` |
| --sds-icon-size-xs-width     | $sds-icon-size-xs-width     | `12px` |
| --sds-icon-size-s-height     | $sds-icon-size-s-height     | `16px` |
| --sds-icon-size-s-width      | $sds-icon-size-s-width      | `16px` |
| --sds-icon-size-l-height     | $sds-icon-size-l-height     | `24px` |
| --sds-icon-size-l-width      | $sds-icon-size-l-width      | `24px` |
| --sds-icon-size-xl-height    | $sds-icon-size-xl-height    | `32px` |
| --sds-icon-size-xl-width     | $sds-icon-size-xl-width     | `32px` |

</p>
</details>

<details><summary>Spaces</summary>
<p>

| CSS Variable        | SASS Variable      | Value  |
| ------------------- | ------------------ | ------ |
| --sds-space-default | $sds-space-default | `12px` |
| --sds-space-xxxs    | $sds-space-xxxs    | `2px`  |
| --sds-space-xxs     | $sds-space-xxs     | `4px`  |
| --sds-space-xs      | $sds-space-xs      | `6px`  |
| --sds-space-s       | $sds-space-s       | `8px`  |
| --sds-space-m       | $sds-space-m       | `12px` |
| --sds-space-l       | $sds-space-l       | `16px` |
| --sds-space-xl      | $sds-space-xl      | `24px` |
| --sds-space-xxl     | $sds-space-xxl     | `40px` |

</p>
</details>

### Component Styles

All components have been refactored and are now using the latest design tokens from the palette. All hardcoded spacings, colors, borders, etc., have been replaced with corresponding values from the theme Palette, making the whole design system dynamic and ready to use different theme files.

### Icons

- All SDS icons have been replaced with newly re-exported icons with larger 16 x 16 and 24 x 24 sizes.
- Loading icons have been re worked to show the animation.
- Icon names are now PascalCase instead of camelCase
- Some icon names have changed as below

| Old Name              | New Name               |
| --------------------- | ---------------------- |
| flagQuestionmark      | FlagQuestionMark       |
| flagXmark             | FlagXMark              |
| gridThreeDots         | GridDots3              |
| linesHorizontal       | LinesHorizontal3       |
| searchLinesHorizontal | SearchLinesHorizontal3 |

### Updated Icon sizes for some components

Since the icons are a bit larger by default now, the s size chevron icon in some components has been replaced with xs size for better visuals.

- Accordion
- ButtonDropdown
- InputDropdown

### Updated `intent` and `color` props

The accepted values for `intent` / `color` props in SDS components has changed to semantic alternates

- `primary` => `accent`
- `info` => `info`
- `error` => `negative`
- `warning` => `notice`
- `success` => `positive`
- `beta` => `beta`

### Reworked Components

- `CellBasic`: Introducing two additional properties to the CellBasic component, enabling the inclusion of elements either to the right or at the bottom of the primary text (https://github.com/chanzuckerberg/sci-components/issues/758).

```js
// New props

primaryTextComponentSlotRight?: React.ReactNode;
primaryTextComponentSlotBottom?: React.ReactNode;
```

- `InputSlider`: Vertical orientated sliders are no longer available.
- `InputText`: the `label` prop now accept ReactNode instead of string.
- `Link`: The Link component now accepts two new props, `sdsSize` and `fontWeight`
- `Tag`: The `color` prop is now optional for the Tag component. If no colors are provided, the Tag will be rendered as a neutral tag. Additionally, a new prop `sdsSize` has been introduced to control the size of the tag.
- `InputToggle`: Added Controlled InputToggle story and fixed component state.

### Storybook

- New story Badges in the preview header (`Stable`, `Beta`, `Needs Revision`, `Work in progress`)
- New story Badges in the sidebar list (`Stable`, `Beta`, `Needs Revision`, `Work in progress`)
- New categorization for stories (Bases, Components, Data Viz, Deprecated)
- Added Bases category to Storybook to cover Borders, Colors, Corners, Shadows and Spaces

### Storybook Stories

Component props are excluded from all stories except for the default story.

# [19.4.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@19.3.0...@czi-sds/components@19.4.0) (2024-02-15)

### Features

- **heatmap:** Base Heatmap Built ([#737](https://github.com/chanzuckerberg/sci-components/issues/737)) ([90bab28](https://github.com/chanzuckerberg/sci-components/commit/90bab2809d560e5d8835b97f89a4f421c85ebed3))

# [19.3.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@19.2.0...@czi-sds/components@19.3.0) (2024-02-15)

### Bug Fixes

- **callout:** allow Callout component to not have an icon ([#717](https://github.com/chanzuckerberg/sci-components/issues/717)) ([4215898](https://github.com/chanzuckerberg/sci-components/commit/4215898e45d0102eccb25efb9924cc086681a652)), closes [#578](https://github.com/chanzuckerberg/sci-components/issues/578)
- **callout:** fix callout expand in production ([#736](https://github.com/chanzuckerberg/sci-components/issues/736)) ([1a4decb](https://github.com/chanzuckerberg/sci-components/commit/1a4decbca90b2bb348465bdafbd29e5a66bc8e93))

### Features

- Add SVG Icon Props ([#726](https://github.com/chanzuckerberg/sci-components/issues/726)) ([f71236f](https://github.com/chanzuckerberg/sci-components/commit/f71236ffb37da248696680666d611b34b75c0da7))
- **icons:** adds hub icons ([#525](https://github.com/chanzuckerberg/sci-components/issues/525)) ([3fc888b](https://github.com/chanzuckerberg/sci-components/commit/3fc888b80f526adc38359eee7792fac133fa1944)), closes [#458](https://github.com/chanzuckerberg/sci-components/issues/458)
- **ions:** new icons added to the SDS library ([#740](https://github.com/chanzuckerberg/sci-components/issues/740)) ([838f888](https://github.com/chanzuckerberg/sci-components/commit/838f888a06de7295b07c7cf038f2103a75ae3ff7))

# [19.2.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@19.0.0...@czi-sds/components@19.2.0) (2024-01-10)

### Bug Fixes

- add focused styling to tabs ([#714](https://github.com/chanzuckerberg/sci-components/issues/714)) ([eb6870f](https://github.com/chanzuckerberg/sci-components/commit/eb6870f6d8bfe213555a5e0c0040308833510ab9))
- add live region to loading indicator ([#719](https://github.com/chanzuckerberg/sci-components/issues/719)) ([9126293](https://github.com/chanzuckerberg/sci-components/commit/9126293f2a4f8d68cb1a2a4994d8e008f1c37478))
- checkbox accessibility ([#716](https://github.com/chanzuckerberg/sci-components/issues/716)) ([2289e3c](https://github.com/chanzuckerberg/sci-components/commit/2289e3ce971a4302f404b99dc439a02a29b067bc)), closes [#690](https://github.com/chanzuckerberg/sci-components/issues/690)

### Features

- **icon:** add cube icon ([#725](https://github.com/chanzuckerberg/sci-components/issues/725)) ([a534985](https://github.com/chanzuckerberg/sci-components/commit/a534985f12f0100e7ca2da29a80ea03bf457b2f8)), closes [#720](https://github.com/chanzuckerberg/sci-components/issues/720)
- **icon:** add new code icon ([#724](https://github.com/chanzuckerberg/sci-components/issues/724)) ([850675f](https://github.com/chanzuckerberg/sci-components/commit/850675f49069f6bb422c22bb5903b120874a4fd0)), closes [#567](https://github.com/chanzuckerberg/sci-components/issues/567)

# [19.1.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@19.0.0...@czi-sds/components@19.1.0) (2023-12-13)

### Bug Fixes

- add focused styling to tabs ([#714](https://github.com/chanzuckerberg/sci-components/issues/714)) ([eb6870f](https://github.com/chanzuckerberg/sci-components/commit/eb6870f6d8bfe213555a5e0c0040308833510ab9))
- add live region to loading indicator ([#719](https://github.com/chanzuckerberg/sci-components/issues/719)) ([9126293](https://github.com/chanzuckerberg/sci-components/commit/9126293f2a4f8d68cb1a2a4994d8e008f1c37478))
- checkbox accessibility ([#716](https://github.com/chanzuckerberg/sci-components/issues/716)) ([2289e3c](https://github.com/chanzuckerberg/sci-components/commit/2289e3ce971a4302f404b99dc439a02a29b067bc)), closes [#690](https://github.com/chanzuckerberg/sci-components/issues/690)

### Features

- **icon:** add cube icon ([#725](https://github.com/chanzuckerberg/sci-components/issues/725)) ([a534985](https://github.com/chanzuckerberg/sci-components/commit/a534985f12f0100e7ca2da29a80ea03bf457b2f8)), closes [#720](https://github.com/chanzuckerberg/sci-components/issues/720)
- **icon:** add new code icon ([#724](https://github.com/chanzuckerberg/sci-components/issues/724)) ([850675f](https://github.com/chanzuckerberg/sci-components/commit/850675f49069f6bb422c22bb5903b120874a4fd0)), closes [#567](https://github.com/chanzuckerberg/sci-components/issues/567)

# [19.0.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@18.1.2...@czi-sds/components@19.0.0) (2023-11-22)

### Bug Fixes

- **defaulttheme:** fix typo in fontWeights, medium = 500 ([#707](https://github.com/chanzuckerberg/sci-components/issues/707)) ([adf650d](https://github.com/chanzuckerberg/sci-components/commit/adf650d84482585a01a9acc6dc48dbfdabab3a50))

### Features

- **multicolumnautocomplete:** first implementation ([#670](https://github.com/chanzuckerberg/sci-components/issues/670)) ([77342c6](https://github.com/chanzuckerberg/sci-components/commit/77342c6745537288d508299629bc1365f51eb446))

### BREAKING CHANGES

- **multicolumnautocomplete:** Autocomplte options type has changed from DefaultDropdownMenuOption to
  DefaultAutocompleteOption.

- refactor(autocomplete): use MUI class names object

- fix(autocomplete): remove dead code

- refactor(autocomplete): update comments and code cleanup

## [18.1.2](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@18.1.1...@czi-sds/components@18.1.2) (2023-10-11)

### Bug Fixes

- call onChange in event callback instead of useEffect ([#620](https://github.com/chanzuckerberg/sci-components/issues/620)) ([8d9ffda](https://github.com/chanzuckerberg/sci-components/commit/8d9ffda2992a112f1e489dabcf10315f0561f167))

## [18.1.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@18.1.0...@czi-sds/components@18.1.1) (2023-10-04)

### Bug Fixes

- **inputsearch:** fix intent and useInput styles ([#618](https://github.com/chanzuckerberg/sci-components/issues/618)) ([11430c1](https://github.com/chanzuckerberg/sci-components/commit/11430c1169391624382e9008a718861f564b4aa5))

# [18.1.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@18.0.1...@czi-sds/components@18.1.0) (2023-09-27)

### Bug Fixes

- **axe:** remove global timeout configuration ([#611](https://github.com/chanzuckerberg/sci-components/issues/611)) ([619bd82](https://github.com/chanzuckerberg/sci-components/commit/619bd8209ea8714ff6ec44dcf4025aba6ba53cf3))
- **icons:** remove fill attribute from IconQuoteLarge svg ([#614](https://github.com/chanzuckerberg/sci-components/issues/614)) ([b585b0d](https://github.com/chanzuckerberg/sci-components/commit/b585b0d2a68d38d0cdaad4cd546be1d5d9e37cff))

### Features

- **icons:** add IconQuoteLarge ([#613](https://github.com/chanzuckerberg/sci-components/issues/613)) ([b14234f](https://github.com/chanzuckerberg/sci-components/commit/b14234f27b1bb5a44e29bc3cd62f3769e46e0dc7))
- **menuitem:** add determinate/indeterminate variant to the MenuItem ([#602](https://github.com/chanzuckerberg/sci-components/issues/602)) ([7c7e3b3](https://github.com/chanzuckerberg/sci-components/commit/7c7e3b36704121db33818de206adb6c6ec484814))

## [18.0.1](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@18.0.0...@czi-sds/components@18.0.1) (2023-09-06)

**Note:** Version bump only for package @czi-sds/components

# [18.0.0](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@17.0.4...@czi-sds/components@18.0.0) (2023-09-06)

## 17.0.2 (2023-09-06)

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

## [17.0.4](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@17.0.3...@czi-sds/components@17.0.4) (2023-09-06)

### Bug Fixes

- **release:** fix workflow JOb to wait for the previous step ([07cc8e1](https://github.com/chanzuckerberg/sci-components/commit/07cc8e1f10314e47ec4778e20b6e0716ad906964))

## [17.0.3](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@17.0.2...@czi-sds/components@17.0.3) (2023-09-06)

### Bug Fixes

- **github:** add GitHub release Jobs to the release workflow ([57940f8](https://github.com/chanzuckerberg/sci-components/commit/57940f8074bb459b91a198b4b87ad73ed4c85573))

## [17.0.2](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@17.0.1...@czi-sds/components@17.0.2) (2023-09-05)

### Bug Fixes

- **release:** fix lerna version access token ([c6e2eb1](https://github.com/chanzuckerberg/sci-components/commit/c6e2eb1436d4b96f1c625b6c6b9e2d198f8ef7e4))
- **release:** remove --create-release from lerna version ([f1dd1cf](https://github.com/chanzuckerberg/sci-components/commit/f1dd1cf514f8182ca4bca71c82f7701deec301e5))
- **release:** test github release ([5d5c588](https://github.com/chanzuckerberg/sci-components/commit/5d5c5880efc07c74175c118e23014a6ee8e959bc))

## [14.6.2](https://github.com/chanzuckerberg/sci-components/compare/@czi-sds/components@14.6.1...@czi-sds/components@14.6.2) (2023-04-26)

**Note:** Version bump only for package @czi-sds/components
