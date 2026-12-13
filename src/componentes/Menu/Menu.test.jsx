import { render, screen } from "@testing-library/react";
import Menu from "./index.jsx";

describe("Menu", () => {
  it("mostra os cinco itens de navegacao", () => {
    render(<Menu />);
    for (const item of [
      "Início",
      "Mais curtidas",
      "Mais vistas",
      "Novas",
      "Surpreenda-me",
    ]) {
      expect(screen.getByText(item)).toBeInTheDocument();
    }
  });
});
