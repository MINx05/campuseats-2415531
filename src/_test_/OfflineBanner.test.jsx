import { describe, it, expect, afterEach } from "vitest";
import { render, screen, act } from "@testing-library/react";
import OfflineBanner from "../components/OfflineBanner.jsx";

// Pretend the connection changed: set navigator.onLine, then fire the event.
function setOnline(value) {
  Object.defineProperty(navigator, "onLine", {
    configurable: true,
    get: () => value,
  });
  window.dispatchEvent(new Event(value ? "online" : "offline"));
}

describe("OfflineBanner", () => {
  afterEach(() => setOnline(true));

  it("shows nothing while online", () => {
    setOnline(true);
    render(<OfflineBanner />);
    expect(screen.queryByText(/you are offline/i)).not.toBeInTheDocument();
  });

  it("appears when the connection drops and disappears when it returns", () => {
    setOnline(true);
    render(<OfflineBanner />);
    act(() => setOnline(false));
    expect(screen.getByText(/you are offline/i)).toBeInTheDocument();
    act(() => setOnline(true));
    // TODO 5: expect the banner to be gone (copy the line from the first test)
    expect(screen.queryByText(/you are offline/i)).not.toBeInTheDocument();
  });
});
