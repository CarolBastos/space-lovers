import { render, screen } from "@testing-library/react";
import Rodape from "./index.jsx";

describe("Rodape", () => {
  it("mostra a autoria e o link do LinkedIn", () => {
    render(<Rodape />);
    expect(screen.getByText("Desenvolvido por Carol Bastos")).toBeInTheDocument();
    const link = screen.getByAltText("ícone do linkedin").closest("a");
    expect(link).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/carol-bastos/"
    );
    expect(link).toHaveAttribute("target", "_blank");
  });
});
