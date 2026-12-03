import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import DockWebcam from "../pages/DockWebcam";
import Home from "../pages/Home";
import WaterQuality from "../pages/WaterQuality";
import Weather from "../components/WeatherContent";

function renderRoute(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/WaterQuality" element={<WaterQuality />} />
        <Route path="/DockWebcam" element={<DockWebcam />} />
        <Route path="/Weather" element={<Weather />} />
      </Routes>
    </MemoryRouter>,
  );
}

vi.mock("../util/fetchWeather", () => ({
  fetchAllWeather: vi.fn().mockResolvedValue([
    {
      date: new Date("2026-11-30T12:00:00Z"),
      TIMESTAMP: "2026-11-30 12:00",
      RECORD: 1,
      AWS: 3.2,
      AWD: 180,
      SIG: 0.4,
      Gust: 5.1,
      AvgAT: 55.6,
      MaxAT: 56,
      MinAT: 55,
      AvgRH: 80,
      AvgBP: 29.9,
      TotRN_5: 0.01,
      DailyRN: 0.2,
      Batt: 12.4,
    },
  ]),
}));

vi.mock("../map/useBuildingAnchors", () => ({
  useBuildingAnchors: vi.fn(() => ({
    "/Weather": { x: 100, y: 100 },
    "/WaterQuality": { x: 200, y: 200 },
    "/DockWebcam": { x: 300, y: 300 },
  })),
}));

describe("Route Tests", () => {
  it("renders Home page for / route", () => {
    renderRoute("/");
    expect(screen.getByRole("application", { name: /Drag to move the map/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Zoom in" })).toBeInTheDocument();

    const linkRoutes = screen.getAllByRole("link").map((link) => link.getAttribute("href"));
    expect(linkRoutes).toEqual(expect.arrayContaining(["/Weather", "/WaterQuality", "/DockWebcam"]));
  });

  it("renders Water Quality page for /WaterQuality route", () => {
    renderRoute("/WaterQuality");
    expect(
      screen.getByRole("heading", { name: "Water Quality", level: 1 }),
    ).toBeInTheDocument();
    const dataRegion = screen.getByRole("region", { name: "Data content" });
    expect(dataRegion).toContainElement(
      screen.getByRole("heading", { name: "Yaquina Water Quality Data" }),
    );
  });

  it("renders Dock Webcam page for /DockWebcam route", () => {
    renderRoute("/DockWebcam");

    // Verify page heading
    expect(screen.getByRole("heading", { name: "Underwater Dock Webcam", level: 1 })
    ).toBeInTheDocument();

    // Verify module description
    expect(screen.getByText("View live footage from the underwater dock webcam.")
    ).toBeInTheDocument();

    // Verify part of learning description
    expect(screen.getByText(/This camera is mounted one meter above the bottom/)
    ).toBeInTheDocument();

    // Verify embedded Youtube video
    const iframe = screen.getByTitle("Underwater Dock Webcam");
    expect(iframe).toBeInTheDocument();
    expect(iframe).toHaveAttribute("src", "https://www.youtube.com/embed/_hg-GqSFD8A?autoplay=1&mute=1&controls=1&rel=0&playsinline=1");
    expect(iframe).toHaveAttribute("allowfullscreen");
  });

  it("renders Weather page for /Weather route", () => {
    renderRoute("/Weather");

    expect(screen.getByRole("button", { name: "Current" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Daily" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Weekly" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Monthly" })).toBeInTheDocument();
  });

  it("shows readings for the selected weather period", async () => {
    renderRoute("/Weather");

    expect(
      await screen.findByRole("heading", { name: "Current Weather" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Average Wind Speed:")).toBeInTheDocument();
    expect(screen.getByText("3.2 MPH")).toBeInTheDocument();
    expect(screen.queryByText("SIG:")).not.toBeInTheDocument();
    expect(screen.queryByText("Battery Voltage:")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Daily" }));
    expect(
      screen.getByRole("heading", { name: "Daily Weather" }),
    ).toBeInTheDocument();
    expect(screen.getByText("3.20 MPH")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Weekly" }));
    expect(
      screen.getByRole("heading", { name: "Weekly Weather" }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Monthly" }));
    expect(
      screen.getByRole("heading", { name: "Monthly Weather" }),
    ).toBeInTheDocument();
  });
});