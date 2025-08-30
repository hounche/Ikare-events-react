import { render, screen, fireEvent } from "@testing-library/react";
import { test, expect } from "vitest";
import App from "../App";

test("ajout d'un événement", async () => {
  render(<App />);

  // Remplir le titre
  const titre = screen.getByLabelText(/titre \*/i);
  fireEvent.change(titre, { target: { value: "Réunion IKare" } });

  // Remplir la date (datetime-local)
  const debut = screen.getByLabelText(/début \*/i);
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  const localValue = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(
    now.getDate()
  )}T${pad(now.getHours())}:${pad(now.getMinutes())}`;

  fireEvent.change(debut, { target: { value: localValue } });

  // Soumettre
  fireEvent.click(screen.getByRole("button", { name: /ajouter/i }));

  // Vérifier que l'event apparaît
  expect(await screen.findByText("Réunion IKare")).toBeInTheDocument();
});
