import { Banner } from "./banner/banner";
import { Component, signal } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { Navbar } from "./navbar/navbar";
import { ListaProdutos } from "./lista-produtos/lista-produtos";
import { Footer } from "./footer/footer";
import { FormsModule } from "@angular/forms";
import { Exercicio01 } from "./exercicios/exercicio01/exercicio01";
import { Diretivas } from "./exemplos/diretivas/diretivas";

@Component({
  selector: "app-root",
  imports: [RouterOutlet, Navbar, Banner, ListaProdutos, Footer, FormsModule, Exercicio01, Diretivas],
  templateUrl: "./app.html",
  styleUrl: "./app.css"
})
export class App {
  protected readonly title = signal("estudo-angular");
}
