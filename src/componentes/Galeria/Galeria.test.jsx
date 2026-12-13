import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Galeria from "./index.jsx";
import fotos from "./fotos.json";

describe("Galeria", () => {
  it("mostra todas as fotos inicialmente", () => {
    render(<Galeria />);
    expect(screen.getByText("Navegue pela galeria")).toBeInTheDocument();
    expect(screen.getAllByText("Nome da Foto")).toHaveLength(fotos.length);
  });

  it("filtra as fotos ao clicar numa tag", async () => {
    render(<Galeria />);
    const tag = fotos[0].tag;
    const esperado = fotos.filter((f) => f.tag === tag).length;
    await userEvent.click(screen.getByText(tag));
    expect(screen.getAllByText("Nome da Foto")).toHaveLength(esperado);
  });

  it("volta a mostrar todas ao clicar em Todas", async () => {
    render(<Galeria />);
    await userEvent.click(screen.getByText(fotos[0].tag));
    await userEvent.click(screen.getByText("Todas"));
    expect(screen.getAllByText("Nome da Foto")).toHaveLength(fotos.length);
  });
});
