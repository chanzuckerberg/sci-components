/* eslint-disable sonarjs/no-duplicate-string */
import { generateSnapshots } from "@chanzuckerberg/story-utils";
import { composeStories } from "@storybook/react-vite";
import { render, screen, fireEvent } from "@testing-library/react";
import { useState } from "react";
import * as stories from "../__storybook__/index.stories";
import StackedBarChart from "../index";

const { Test } = composeStories(stories);

const STACKED_BAR_CHART_TEST_ID = "stacked-bar-chart";
const BUTTON_ROLE = "button";

/**
 * jsdom measures every element as an empty box at 0,0. A browser does that
 * only for an element that is no longer in the document.
 */
function mockBrowserLayout() {
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(
    function getBoundingClientRect(this: HTMLElement) {
      return this.isConnected ? new DOMRect(200, 100, 80, 20) : new DOMRect();
    }
  );
}

function getMenuPosition() {
  const paper = document.querySelector<HTMLElement>(".MuiPopover-paper");
  return { top: paper?.style.top, left: paper?.style.left };
}

/** In cumulative mode, the last segment of the bar is the Remaining segment */
function getRemainingSegment() {
  const segments = document.querySelectorAll(
    `[data-testid="${STACKED_BAR_CHART_TEST_ID}"] > div > div:first-child > div`
  );
  return segments[segments.length - 1];
}

const sampleData = [
  {
    name: "Category A",
    value: 100,
    tooltip: { showSectionHeader: false, data: [] },
  },
  {
    name: "Category B",
    value: 200,
    tooltip: { showSectionHeader: false, data: [] },
  },
  {
    name: "Category C",
    value: 300,
    tooltip: { showSectionHeader: false, data: [] },
  },
];

describe("<StackedBarChart />", () => {
  generateSnapshots(stories);

  it("renders StackedBarChart component", () => {
    render(<Test />);
    const elements = screen.getAllByTestId(STACKED_BAR_CHART_TEST_ID);
    expect(elements.length).toBeTruthy();
  });

  it("renders with title", () => {
    render(
      <StackedBarChart
        data={sampleData}
        title="Test Chart"
        data-testid={STACKED_BAR_CHART_TEST_ID}
      />
    );

    expect(screen.getByText("Test Chart")).toBeInTheDocument();
  });

  it("renders without title", () => {
    render(
      <StackedBarChart
        data={sampleData}
        data-testid={STACKED_BAR_CHART_TEST_ID}
      />
    );

    const chartElement = screen.getByTestId(STACKED_BAR_CHART_TEST_ID);
    expect(chartElement).toBeInTheDocument();
  });

  it("displays default badge with item count", () => {
    render(
      <StackedBarChart
        data={sampleData}
        title="Test Chart"
        data-testid={STACKED_BAR_CHART_TEST_ID}
      />
    );

    expect(screen.getByText("3")).toBeInTheDocument();
  });

  it("displays custom badge text", () => {
    render(
      <StackedBarChart
        data={sampleData}
        title="Test Chart"
        badge="Custom Badge"
        data-testid={STACKED_BAR_CHART_TEST_ID}
      />
    );

    expect(screen.getByText("Custom Badge")).toBeInTheDocument();
  });

  it("hides badge when hideBadge is true", () => {
    render(
      <StackedBarChart
        data={sampleData}
        title="Test Chart"
        badge="Badge Text"
        hideBadge
        data-testid={STACKED_BAR_CHART_TEST_ID}
      />
    );

    expect(screen.queryByText("Badge Text")).not.toBeInTheDocument();
  });

  it("displays Count of items in badge when all items are selected", () => {
    render(
      <StackedBarChart
        data={sampleData}
        title="Test Chart"
        selectedIndices={[0, 1, 2]}
        data-testid={STACKED_BAR_CHART_TEST_ID}
      />
    );

    expect(screen.getByText("3")).toBeInTheDocument();
  });

  it("displays 'X of Y' badge for partial selection", () => {
    render(
      <StackedBarChart
        data={sampleData}
        title="Test Chart"
        selectedIndices={[0, 1]}
        data-testid={STACKED_BAR_CHART_TEST_ID}
      />
    );

    expect(screen.getByText("2 of 3")).toBeInTheDocument();
  });

  it("shows legend by default", () => {
    render(
      <StackedBarChart
        data={sampleData}
        data-testid={STACKED_BAR_CHART_TEST_ID}
      />
    );

    expect(screen.getByText("Category A")).toBeInTheDocument();
    expect(screen.getByText("Category B")).toBeInTheDocument();
    expect(screen.getByText("Category C")).toBeInTheDocument();
  });

  it("hides legend when showLegend is false", () => {
    render(
      <StackedBarChart
        data={sampleData}
        showLegend={false}
        data-testid={STACKED_BAR_CHART_TEST_ID}
      />
    );

    expect(screen.queryByText("Category A")).not.toBeInTheDocument();
    expect(screen.queryByText("Category B")).not.toBeInTheDocument();
    expect(screen.queryByText("Category C")).not.toBeInTheDocument();
  });

  it("shows percentage values in legend in percentage mode", () => {
    render(
      <StackedBarChart
        data={sampleData}
        mode="proportional"
        showLegendValues
        data-testid={STACKED_BAR_CHART_TEST_ID}
      />
    );

    // 100/(100+200+300) = 17%, 200/600 = 33%, 300/600 = 50%
    expect(screen.getByText("17%")).toBeInTheDocument();
    expect(screen.getByText("33%")).toBeInTheDocument();
    expect(screen.getByText("50%")).toBeInTheDocument();
  });

  it("shows amount values with unit in cumulative mode", () => {
    render(
      <StackedBarChart
        data={sampleData}
        mode="cumulative"
        unit="datasets"
        showLegendValues
        legendValueFormat="count"
        data-testid={STACKED_BAR_CHART_TEST_ID}
      />
    );

    expect(screen.getByText("100 datasets")).toBeInTheDocument();
    expect(screen.getByText("200 datasets")).toBeInTheDocument();
    expect(screen.getByText("300 datasets")).toBeInTheDocument();
  });

  it("hides legend values when showLegendValues is false", () => {
    render(
      <StackedBarChart
        data={sampleData}
        showLegendValues={false}
        data-testid={STACKED_BAR_CHART_TEST_ID}
      />
    );

    expect(screen.queryByText(/\d+%/)).not.toBeInTheDocument();
  });

  it("renders remaining segment in cumulative mode with maxAmount", () => {
    render(
      <StackedBarChart
        data={sampleData}
        mode="cumulative"
        maxAmount={1000}
        showLegendValues
        legendValueFormat="count"
        data-testid={STACKED_BAR_CHART_TEST_ID}
      />
    );

    // Total is 600, remaining is 400
    expect(screen.getByText("Remaining")).toBeInTheDocument();
    expect(screen.getByText("400")).toBeInTheDocument();
  });

  it("uses custom remainingLabel", () => {
    render(
      <StackedBarChart
        data={sampleData}
        mode="cumulative"
        maxAmount={1000}
        remainingLabel="Unknown"
        showLegendValues
        data-testid={STACKED_BAR_CHART_TEST_ID}
      />
    );

    expect(screen.getByText("Unknown")).toBeInTheDocument();
  });

  it("uses remainingUnit for remaining segment", () => {
    render(
      <StackedBarChart
        data={sampleData}
        mode="cumulative"
        maxAmount={1000}
        remainingUnit="GB"
        showLegendValues
        legendValueFormat="count"
        data-testid={STACKED_BAR_CHART_TEST_ID}
      />
    );

    expect(screen.getByText("400 GB")).toBeInTheDocument();
  });

  it("calls onSelectionChange when segment is clicked", () => {
    const handleSelectionChange = vi.fn();

    render(
      <StackedBarChart
        data={sampleData}
        selectedIndices={[]}
        onSelectionChange={handleSelectionChange}
        data-testid={STACKED_BAR_CHART_TEST_ID}
      />
    );

    const firstLegendItem = screen.getByRole(BUTTON_ROLE, {
      name: /Category A/i,
    });
    fireEvent.click(firstLegendItem);

    expect(handleSelectionChange).toHaveBeenCalledTimes(1);
    expect(handleSelectionChange).toHaveBeenCalledWith([0], [sampleData[0]]);
  });

  it("deselects item when clicking selected item", () => {
    const handleSelectionChange = vi.fn();

    render(
      <StackedBarChart
        data={sampleData}
        selectedIndices={[0]}
        onSelectionChange={handleSelectionChange}
        data-testid={STACKED_BAR_CHART_TEST_ID}
      />
    );

    const firstLegendItem = screen.getByRole(BUTTON_ROLE, {
      name: /Category A/i,
    });
    fireEvent.click(firstLegendItem);

    expect(handleSelectionChange).toHaveBeenCalledTimes(1);
    expect(handleSelectionChange).toHaveBeenCalledWith([], []);
  });

  it("supports multi-selection", () => {
    const handleSelectionChange = vi.fn();

    render(
      <StackedBarChart
        data={sampleData}
        selectedIndices={[0]}
        onSelectionChange={handleSelectionChange}
        data-testid={STACKED_BAR_CHART_TEST_ID}
      />
    );

    const secondLegendItem = screen.getByRole(BUTTON_ROLE, {
      name: /Category B/i,
    });
    fireEvent.click(secondLegendItem);

    expect(handleSelectionChange).toHaveBeenCalledTimes(1);
    expect(handleSelectionChange).toHaveBeenCalledWith(
      [0, 1],
      [sampleData[0], sampleData[1]]
    );
  });

  it("respects custom width", () => {
    render(
      <StackedBarChart
        data={sampleData}
        width="500px"
        data-testid={STACKED_BAR_CHART_TEST_ID}
      />
    );

    const chartElement = screen.getByTestId(STACKED_BAR_CHART_TEST_ID);
    expect(chartElement).toBeInTheDocument();
  });

  it("renders with custom colors from data", () => {
    const dataWithColors = [
      {
        name: "Red Item",
        value: 100,
        color: "#FF0000",
        tooltip: { showSectionHeader: false, data: [] },
      },
      {
        name: "Blue Item",
        value: 200,
        color: "#0000FF",
        tooltip: { showSectionHeader: false, data: [] },
      },
    ];

    render(
      <StackedBarChart
        data={dataWithColors}
        data-testid={STACKED_BAR_CHART_TEST_ID}
      />
    );

    expect(screen.getByText("Red Item")).toBeInTheDocument();
    expect(screen.getByText("Blue Item")).toBeInTheDocument();
  });

  it("generates colors when not provided in data", () => {
    render(
      <StackedBarChart
        data={sampleData}
        data-testid={STACKED_BAR_CHART_TEST_ID}
      />
    );

    // Just verify the chart renders - color generation is internal
    expect(screen.getByText("Category A")).toBeInTheDocument();
    expect(screen.getByText("Category B")).toBeInTheDocument();
    expect(screen.getByText("Category C")).toBeInTheDocument();
  });

  it("renders disabled items in legend", () => {
    const dataWithDisabled = [
      {
        name: "Active Item",
        value: 100,
        tooltip: { showSectionHeader: false, data: [] },
      },
      {
        name: "Disabled Item",
        value: 200,
        disabled: true,
        tooltip: { showSectionHeader: false, data: [] },
      },
    ];

    render(
      <StackedBarChart
        data={dataWithDisabled}
        data-testid={STACKED_BAR_CHART_TEST_ID}
      />
    );

    const disabledItem = screen.getByRole(BUTTON_ROLE, {
      name: /Disabled Item/i,
    });
    expect(disabledItem).toHaveAttribute("aria-disabled", "true");
  });

  it("uses item-specific units over global unit", () => {
    const dataWithUnits = [
      {
        name: "Item with GB",
        value: 100,
        unit: "GB",
        tooltip: { showSectionHeader: false, data: [] },
      },
      {
        name: "Item with MB",
        value: 200,
        unit: "MB",
        tooltip: { showSectionHeader: false, data: [] },
      },
    ];

    render(
      <StackedBarChart
        data={dataWithUnits}
        mode="cumulative"
        unit="KB"
        showLegendValues
        legendValueFormat="count"
        data-testid={STACKED_BAR_CHART_TEST_ID}
      />
    );

    expect(screen.getByText("100 GB")).toBeInTheDocument();
    expect(screen.getByText("200 MB")).toBeInTheDocument();
  });

  it("does not render remaining segment when total equals maxAmount", () => {
    render(
      <StackedBarChart
        data={sampleData}
        mode="cumulative"
        maxAmount={600}
        data-testid={STACKED_BAR_CHART_TEST_ID}
      />
    );

    expect(screen.queryByText("Remaining")).not.toBeInTheDocument();
  });

  it("does not render remaining segment in percentage mode", () => {
    render(
      <StackedBarChart
        data={sampleData}
        mode="proportional"
        maxAmount={1000}
        data-testid={STACKED_BAR_CHART_TEST_ID}
      />
    );

    expect(screen.queryByText("Remaining")).not.toBeInTheDocument();
  });

  it("handles empty data array", () => {
    render(
      <StackedBarChart
        data={[]}
        title="Empty Chart"
        data-testid={STACKED_BAR_CHART_TEST_ID}
      />
    );

    const chartElement = screen.getByTestId(STACKED_BAR_CHART_TEST_ID);
    expect(chartElement).toBeInTheDocument();
    expect(screen.getByText("Empty Chart")).toBeInTheDocument();
  });

  it("renders without onSelectionChange callback", () => {
    render(
      <StackedBarChart
        data={sampleData}
        data-testid={STACKED_BAR_CHART_TEST_ID}
      />
    );

    const firstLegendItem = screen.getByRole(BUTTON_ROLE, {
      name: /Category A/i,
    });

    // Should not throw error when clicking without callback
    expect(() => fireEvent.click(firstLegendItem)).not.toThrow();
  });

  it("passes additional props to wrapper", () => {
    render(
      <StackedBarChart
        data={sampleData}
        data-testid={STACKED_BAR_CHART_TEST_ID}
        aria-label="Test Chart"
      />
    );

    const chartElement = screen.getByTestId(STACKED_BAR_CHART_TEST_ID);
    expect(chartElement).toHaveAttribute("aria-label", "Test Chart");
  });

  describe("Mouse event handlers", () => {
    it("calls onSegmentMouseEnter when hovering over a bar segment", () => {
      const handleSegmentMouseEnter = vi.fn();

      const { container } = render(
        <StackedBarChart
          data={sampleData}
          onSegmentMouseEnter={handleSegmentMouseEnter}
          data-testid={STACKED_BAR_CHART_TEST_ID}
        />
      );

      // Get all bar segments (styled divs within BarContainer)
      const barSegments = container.querySelectorAll(
        '[data-testid="stacked-bar-chart"] > div > div > div'
      );

      // Hover over the first segment
      fireEvent.mouseEnter(barSegments[0]);

      expect(handleSegmentMouseEnter).toHaveBeenCalledTimes(1);
      expect(handleSegmentMouseEnter).toHaveBeenCalledWith(sampleData[0], 0);
    });

    it("calls onSegmentMouseLeave when mouse leaves a bar segment", () => {
      const handleSegmentMouseLeave = vi.fn();

      const { container } = render(
        <StackedBarChart
          data={sampleData}
          onSegmentMouseLeave={handleSegmentMouseLeave}
          data-testid={STACKED_BAR_CHART_TEST_ID}
        />
      );

      const barSegments = container.querySelectorAll(
        '[data-testid="stacked-bar-chart"] > div > div > div'
      );

      // Hover and then leave the first segment
      fireEvent.mouseEnter(barSegments[0]);
      fireEvent.mouseLeave(barSegments[0]);

      expect(handleSegmentMouseLeave).toHaveBeenCalledTimes(1);
      expect(handleSegmentMouseLeave).toHaveBeenCalledWith(sampleData[0], 0);
    });

    it("calls onLegendItemMouseEnter when hovering over a legend item", () => {
      const handleLegendItemMouseEnter = vi.fn();

      render(
        <StackedBarChart
          data={sampleData}
          onLegendItemMouseEnter={handleLegendItemMouseEnter}
          data-testid={STACKED_BAR_CHART_TEST_ID}
        />
      );

      const firstLegendItem = screen.getByRole(BUTTON_ROLE, {
        name: /Category A/i,
      });

      fireEvent.mouseEnter(firstLegendItem);

      expect(handleLegendItemMouseEnter).toHaveBeenCalledTimes(1);
      expect(handleLegendItemMouseEnter).toHaveBeenCalledWith(sampleData[0], 0);
    });

    it("calls onLegendItemMouseLeave when mouse leaves a legend item", () => {
      const handleLegendItemMouseLeave = vi.fn();

      render(
        <StackedBarChart
          data={sampleData}
          onLegendItemMouseLeave={handleLegendItemMouseLeave}
          data-testid={STACKED_BAR_CHART_TEST_ID}
        />
      );

      const firstLegendItem = screen.getByRole(BUTTON_ROLE, {
        name: /Category A/i,
      });

      fireEvent.mouseEnter(firstLegendItem);
      fireEvent.mouseLeave(firstLegendItem);

      expect(handleLegendItemMouseLeave).toHaveBeenCalledTimes(1);
      expect(handleLegendItemMouseLeave).toHaveBeenCalledWith(sampleData[0], 0);
    });

    it("does not call segment handlers for disabled items", () => {
      const handleSegmentMouseEnter = vi.fn();
      const dataWithDisabled = [
        ...sampleData,
        { name: "Disabled", value: 50, disabled: true },
      ];

      const { container } = render(
        <StackedBarChart
          data={dataWithDisabled}
          onSegmentMouseEnter={handleSegmentMouseEnter}
          data-testid={STACKED_BAR_CHART_TEST_ID}
        />
      );

      const barSegments = container.querySelectorAll(
        '[data-testid="stacked-bar-chart"] > div > div > div'
      );

      // Try to hover over the disabled segment (last one)
      fireEvent.mouseEnter(barSegments[barSegments.length - 1]);

      // Handler should not be called for disabled segment
      // (disabled segments have pointer-events: none)
      expect(handleSegmentMouseEnter).not.toHaveBeenCalled();
    });
  });

  describe("Click event handlers", () => {
    it("calls onSegmentClick when clicking a bar segment", () => {
      const handleSegmentClick = vi.fn();

      const { container } = render(
        <StackedBarChart
          data={sampleData}
          onSegmentClick={handleSegmentClick}
          data-testid={STACKED_BAR_CHART_TEST_ID}
        />
      );

      const barSegments = container.querySelectorAll(
        '[data-testid="stacked-bar-chart"] > div > div > div'
      );

      fireEvent.click(barSegments[0]);

      expect(handleSegmentClick).toHaveBeenCalledTimes(1);
      expect(handleSegmentClick).toHaveBeenCalledWith(sampleData[0], 0);
    });

    it("calls both onSegmentClick and onSelectionChange when both are provided", () => {
      const handleSegmentClick = vi.fn();
      const handleSelectionChange = vi.fn();

      const { container } = render(
        <StackedBarChart
          data={sampleData}
          selectedIndices={[]}
          onSegmentClick={handleSegmentClick}
          onSelectionChange={handleSelectionChange}
          data-testid={STACKED_BAR_CHART_TEST_ID}
        />
      );

      const barSegments = container.querySelectorAll(
        '[data-testid="stacked-bar-chart"] > div > div > div'
      );

      fireEvent.click(barSegments[0]);

      expect(handleSegmentClick).toHaveBeenCalledTimes(1);
      expect(handleSegmentClick).toHaveBeenCalledWith(sampleData[0], 0);
      expect(handleSelectionChange).toHaveBeenCalledTimes(1);
    });

    it("does not call onSegmentClick for disabled items", () => {
      const handleSegmentClick = vi.fn();
      const dataWithDisabled = [
        ...sampleData,
        { name: "Disabled", value: 50, disabled: true },
      ];

      const { container } = render(
        <StackedBarChart
          data={dataWithDisabled}
          onSegmentClick={handleSegmentClick}
          data-testid={STACKED_BAR_CHART_TEST_ID}
        />
      );

      const barSegments = container.querySelectorAll(
        '[data-testid="stacked-bar-chart"] > div > div > div'
      );

      // Click the disabled segment (last one)
      fireEvent.click(barSegments[barSegments.length - 1]);

      expect(handleSegmentClick).not.toHaveBeenCalled();
    });

    it("calls onLegendItemClick when clicking a legend item", () => {
      const handleLegendItemClick = vi.fn();

      render(
        <StackedBarChart
          data={sampleData}
          onLegendItemClick={handleLegendItemClick}
          data-testid={STACKED_BAR_CHART_TEST_ID}
        />
      );

      const firstLegendItem = screen.getByRole(BUTTON_ROLE, {
        name: /Category A/i,
      });

      fireEvent.click(firstLegendItem);

      expect(handleLegendItemClick).toHaveBeenCalledTimes(1);
      expect(handleLegendItemClick).toHaveBeenCalledWith(sampleData[0], 0);
    });

    it("does not call onLegendItemClick for disabled items", () => {
      const handleLegendItemClick = vi.fn();
      const dataWithDisabled = [
        { name: "Active", value: 100 },
        { name: "Disabled", value: 200, disabled: true },
      ];

      render(
        <StackedBarChart
          data={dataWithDisabled}
          onLegendItemClick={handleLegendItemClick}
          data-testid={STACKED_BAR_CHART_TEST_ID}
        />
      );

      const disabledLegendItem = screen.getByRole(BUTTON_ROLE, {
        name: /Disabled/i,
      });

      fireEvent.click(disabledLegendItem);

      expect(handleLegendItemClick).not.toHaveBeenCalled();
    });
  });

  describe("maxItems", () => {
    const manyItems = [
      { name: "Alpha", value: 50 },
      { name: "Beta", value: 30 },
      { name: "Gamma", value: 10 },
      { name: "Delta", value: 6 },
      { name: "Epsilon", value: 4 },
    ];

    afterEach(() => {
      vi.restoreAllMocks();
    });

    it("ignores maxItems in proportional mode", () => {
      render(<StackedBarChart data={manyItems} maxItems={3} />);

      expect(screen.getByText("Epsilon")).toBeInTheDocument();
      expect(screen.queryByRole(BUTTON_ROLE, { name: /Remaining/ })).toBeNull();
      expect(
        screen.getByRole(BUTTON_ROLE, { name: /Epsilon/ })
      ).not.toHaveAttribute("aria-haspopup");
    });

    it("folds hidden items into the remaining entry in cumulative mode", () => {
      render(
        <StackedBarChart
          data={manyItems}
          maxItems={3}
          mode="cumulative"
          remainingLabel="Other"
          legendValueFormat="count"
        />
      );

      expect(
        screen.getByRole(BUTTON_ROLE, { name: "Other: 10" })
      ).toBeInTheDocument();
      expect(screen.queryByText("Delta")).not.toBeInTheDocument();
    });

    it("opens a menu of hidden items from the remaining entry that select by data index", () => {
      const handleSelectionChange = vi.fn();

      render(
        <StackedBarChart
          data={manyItems}
          maxItems={3}
          mode="cumulative"
          remainingLabel="Other"
          selectedIndices={[]}
          onSelectionChange={handleSelectionChange}
        />
      );

      fireEvent.click(screen.getByRole(BUTTON_ROLE, { name: /Other/ }));
      fireEvent.click(screen.getByRole(BUTTON_ROLE, { name: /Epsilon/ }));

      expect(handleSelectionChange).toHaveBeenCalledWith([4], [manyItems[4]]);
    });

    it("marks the remaining entry as pressed when a hidden item is selected", () => {
      const handleSelectionChange = vi.fn();

      render(
        <StackedBarChart
          data={manyItems}
          maxItems={3}
          mode="cumulative"
          maxAmount={200}
          selectedIndices={[3]}
          onSelectionChange={handleSelectionChange}
        />
      );

      const remainingEntry = screen.getByRole(BUTTON_ROLE, {
        name: /Remaining/,
      });
      expect(remainingEntry).toHaveAttribute("aria-pressed", "true");

      fireEvent.click(remainingEntry);
      fireEvent.click(screen.getByRole(BUTTON_ROLE, { name: /Delta/ }));

      expect(handleSelectionChange).toHaveBeenCalledWith([], []);
    });

    it("keeps the remaining menu anchored when a selection changes the hidden count", () => {
      mockBrowserLayout();
      const maxItems = 3;

      const RefetchingChart = () => {
        const [data, setData] = useState(manyItems);
        const [selectedIndices, setSelectedIndices] = useState<number[]>([]);

        return (
          <StackedBarChart
            data={data}
            mode="cumulative"
            maxItems={maxItems}
            remainingLabel={`Other (${data.length - maxItems})`}
            selectedIndices={selectedIndices}
            onSelectionChange={(indices) => {
              setSelectedIndices(indices);
              setData(manyItems.slice(0, 4));
            }}
          />
        );
      };

      render(<RefetchingChart />);

      fireEvent.click(screen.getByRole(BUTTON_ROLE, { name: /Other \(2\)/ }));
      const openPosition = getMenuPosition();

      fireEvent.click(screen.getByRole(BUTTON_ROLE, { name: /Delta/ }));

      // The open menu hides the rest of the page from assistive technology
      expect(
        screen.getByRole(BUTTON_ROLE, { name: /Other \(1\)/, hidden: true })
      ).toHaveAttribute("aria-expanded", "true");
      expect(getMenuPosition()).toEqual(openPosition);
    });

    it("does not lock page scroll while the remaining menu is open", () => {
      render(
        <StackedBarChart data={manyItems} mode="cumulative" maxItems={3} />
      );

      fireEvent.click(screen.getByRole(BUTTON_ROLE, { name: /Remaining/ }));

      expect(screen.getByText("Delta")).toBeInTheDocument();
      expect(document.body.style.overflow).toBe("");
      expect(document.body.style.paddingRight).toBe("");
    });

    it("opens the remaining entry's menu from the remaining segment", () => {
      const handleSelectionChange = vi.fn();

      render(
        <StackedBarChart
          data={manyItems}
          maxItems={3}
          mode="cumulative"
          remainingLabel="Other"
          selectedIndices={[]}
          onSelectionChange={handleSelectionChange}
          data-testid={STACKED_BAR_CHART_TEST_ID}
        />
      );

      fireEvent.click(getRemainingSegment());

      // The open menu hides the rest of the page from assistive technology
      expect(
        screen.getByRole(BUTTON_ROLE, { name: /Other/, hidden: true })
      ).toHaveAttribute("aria-expanded", "true");

      fireEvent.click(screen.getByRole(BUTTON_ROLE, { name: /Epsilon/ }));

      expect(handleSelectionChange).toHaveBeenCalledWith([4], [manyItems[4]]);
    });

    it("keeps the menu closed when the hidden items go away and come back", () => {
      const renderChart = (data: typeof manyItems) => (
        <StackedBarChart
          data={data}
          maxItems={3}
          mode="cumulative"
          data-testid={STACKED_BAR_CHART_TEST_ID}
        />
      );
      const { rerender } = render(renderChart(manyItems));

      fireEvent.click(getRemainingSegment());
      rerender(renderChart(manyItems.slice(0, 3)));
      rerender(renderChart(manyItems));

      expect(screen.queryByText("Delta")).not.toBeInTheDocument();
    });

    it("leaves the remaining segment inert while the legend is hidden", () => {
      const renderChart = (showLegend: boolean) => (
        <StackedBarChart
          data={manyItems}
          maxItems={3}
          mode="cumulative"
          showLegend={showLegend}
          data-testid={STACKED_BAR_CHART_TEST_ID}
        />
      );
      const { rerender } = render(renderChart(false));

      fireEvent.click(getRemainingSegment());
      rerender(renderChart(true));

      expect(screen.queryByText("Delta")).not.toBeInTheDocument();
    });

    it("renders every item individually when maxItems is not exceeded", () => {
      render(
        <StackedBarChart data={manyItems} mode="cumulative" maxItems={5} />
      );

      expect(screen.getByText("Epsilon")).toBeInTheDocument();
    });
  });
});
