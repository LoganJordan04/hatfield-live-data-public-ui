import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import DockWebcam from "../pages/DockWebcam";
import Home from "../pages/Home";
import WaterQuality from "../pages/WaterQuality";
import Weather from "../pages/weather";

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
  fetchLatestWeather: vi.fn().mockResolvedValue(null),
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
    expect(screen.getByText("View live footage from the dock webcam.")
    ).toBeInTheDocument();

    // Verify part of learning description
    expect(screen.getByText(/This camera is mounted one meter above the bottom/)
    ).toBeInTheDocument();

    // Verify embedded Youtube video
    const iframe = screen.getByTitle("Underwater Dock Webcam");
    expect(iframe).toBeInTheDocument();
    expect(iframe).toHaveAttribute("src", "https://www.youtube.com/embed/_hg-GqSFD8A?autoplay=1");
    expect(iframe).toHaveAttribute("allowfullscreen");
  });

  it("renders Weather page for /Weather route", () => {
    renderRoute("/Weather");
    expect(screen.getByRole("heading", { name: "Weather Data" })).toBeInTheDocument();
  });
});
