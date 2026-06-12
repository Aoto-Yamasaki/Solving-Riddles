import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { App } from "./App";

function installMemoryStorage() {
  const values = new Map<string, string>();
  const storage: Storage = {
    get length() {
      return values.size;
    },
    clear: () => values.clear(),
    getItem: (key) => values.get(key) ?? null,
    key: (index) => Array.from(values.keys())[index] ?? null,
    removeItem: (key) => values.delete(key),
    setItem: (key, value) => values.set(key, value)
  };
  Object.defineProperty(window, "localStorage", { value: storage, configurable: true });
}

async function answer(label: string, value: string) {
  const input = screen.getByLabelText(label);
  await userEvent.clear(input);
  await userEvent.type(input, value);
  await userEvent.click(screen.getAllByRole("button", { name: "送信" })[0]);
}

describe("App flow", () => {
  beforeEach(() => {
    installMemoryStorage();
    window.history.replaceState(null, "", `/?access=${import.meta.env.VITE_SITE_ACCESS_TOKEN ?? ""}`);
    vi.spyOn(window, "confirm").mockReturnValue(true);
  });

  it("unlocks puzzles in order and reaches the clear screen", async () => {
    render(<App />);

    expect(screen.getByRole("tab", { name: "問1" })).toBeTruthy();
    expect(screen.queryByRole("tab", { name: "問2" })).toBeNull();

    await answer("問1の答え", "時間");
    expect(await screen.findByRole("tab", { name: /問2/ })).toBeTruthy();
    expect(screen.getByText("N E S S W")).toBeTruthy();
    expect(
      screen.getByText((_, node) => node?.textContent?.replace(/\s+/g, " ").trim() === "牛から N E S S W の順に進め。")
    ).toBeTruthy();

    await answer("問2の答え", "夏祭り");
    expect(await screen.findByRole("tab", { name: /問3/ })).toBeTruthy();
    expect(screen.getByText("9 - 3 = ?")).toBeTruthy();

    await answer("問3の答え", "へび");
    expect(screen.getByText("「一問目の答え」を進めよ。")).toBeTruthy();

    const clock = screen.getByRole("button", { name: "時計アイコン、時計回りで夜にする" });
    for (let index = 0; index < 7; index += 1) {
      await userEvent.click(clock);
    }
    await waitFor(() => {
      expect(screen.queryByText("「一問目の答え」を進めよ。")).toBeNull();
    });
    expect(screen.queryByRole("tab", { name: /問2/ })).toBeNull();
  });
});
