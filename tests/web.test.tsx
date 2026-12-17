import { fireEvent, render, screen } from "@testing-library/react";
import { Button, Card, EmptyState, ErrorState, Heading, Notice, Page, Table, TextField } from "../src/web";

describe("web components", () => {
  it("lays out a page with its title and header", () => {
    render(
      <Page title="Intakes" header={<span>Signed in as Ada</span>} wide>
        <Card>
          <Heading>Today</Heading>
        </Card>
      </Page>,
    );
    expect(screen.getByRole("heading", { level: 1, name: "Intakes" })).toBeTruthy();
    expect(screen.getByRole("heading", { level: 2, name: "Today" })).toBeTruthy();
    expect(screen.getByRole("banner").textContent).toBe("Signed in as Ada");
    expect(screen.getByRole("main").className).toContain("vx-wide");
  });

  it("renders a page without a header", () => {
    render(<Page title="Plain">x</Page>);
    expect(screen.queryByRole("banner")).toBeNull();
    expect(screen.getByRole("main").className).toBe("vx-page-main");
  });

  it("makes a button that can be busy or disabled", () => {
    const onClick = vi.fn();
    const { rerender } = render(<Button onClick={onClick}>Save</Button>);
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(onClick).toHaveBeenCalledTimes(1);
    rerender(
      <Button busy kind="secondary" onClick={onClick}>
        Save
      </Button>,
    );
    const busy = screen.getByRole("button", { name: "Save" });
    expect(busy.getAttribute("aria-busy")).toBe("true");
    expect((busy as HTMLButtonElement).disabled).toBe(true);
    expect(busy.dataset.kind).toBe("secondary");
    rerender(
      <Button type="submit" disabled={false} busy>
        Save
      </Button>,
    );
    expect((screen.getByRole("button") as HTMLButtonElement).disabled).toBe(false);
  });

  it("ties a field's label, hint and error to the input", () => {
    const { rerender } = render(<TextField label="Name" hint="As on their ID" />);
    const input = screen.getByLabelText("Name");
    expect(input.getAttribute("aria-invalid")).toBeNull();
    expect(input.getAttribute("aria-describedby")).toContain("hint");
    rerender(<TextField label="Name" error="Enter a name" />);
    const invalid = screen.getByLabelText("Name");
    expect(invalid.getAttribute("aria-invalid")).toBe("true");
    expect(screen.getByRole("alert").textContent).toBe("Enter a name");
    expect(invalid.getAttribute("aria-describedby")).toBe(screen.getByRole("alert").id);
    rerender(<TextField label="Name" />);
    expect(screen.getByLabelText("Name").getAttribute("aria-describedby")).toBeNull();
  });

  it("announces danger as an alert and warnings as status", () => {
    render(
      <>
        <Notice tone="danger">Failed</Notice>
        <Notice tone="warning">Offline</Notice>
      </>,
    );
    expect(screen.getByRole("alert").textContent).toBe("Failed");
    expect(screen.getByRole("status").textContent).toBe("Offline");
  });

  it("shows empty and error states with their actions", () => {
    const onRetry = vi.fn();
    render(
      <>
        <EmptyState title="No intakes yet" action={<Button>New intake</Button>}>
          Intakes you start appear here.
        </EmptyState>
        <ErrorState onRetry={onRetry}>We couldn't load the intakes.</ErrorState>
      </>,
    );
    expect(screen.getByRole("status").textContent).toContain("No intakes yet");
    expect(screen.getByRole("alert").textContent).toContain("Something went wrong");
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(onRetry).toHaveBeenCalled();
  });

  it("shows bare states without text or actions", () => {
    render(
      <>
        <EmptyState title="Nothing" />
        <ErrorState title="Down" />
      </>,
    );
    expect(screen.getByRole("status").querySelector("p")).toBeNull();
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("gives a table a caption and column headers, or its empty state", () => {
    const columns = [
      { header: "Name", cell: (r: { id: string; name: string }) => r.name },
      { header: "Id", cell: (r: { id: string; name: string }) => r.id },
    ];
    const { rerender } = render(
      <Table caption="People" columns={columns} rows={[{ id: "1", name: "Ada" }]} rowKey={(r) => r.id} />,
    );
    expect(screen.getByRole("table", { name: "People" })).toBeTruthy();
    expect(screen.getAllByRole("columnheader").map((h) => h.textContent)).toEqual(["Name", "Id"]);
    expect(screen.getByRole("cell", { name: "Ada" })).toBeTruthy();
    rerender(
      <Table caption="People" columns={columns} rows={[]} rowKey={(r) => r.id} empty={<p>No people</p>} />,
    );
    expect(screen.queryByRole("table")).toBeNull();
    expect(screen.getByText("No people")).toBeTruthy();
    rerender(<Table caption="People" columns={columns} rows={[]} rowKey={(r) => r.id} />);
    expect(screen.getByRole("table")).toBeTruthy();
  });
});
