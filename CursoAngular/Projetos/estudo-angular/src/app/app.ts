import { Banner } from "./banner/banner";
import { Component, signal } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { Navbar } from "./navbar/navbar";
import { ListaProdutos } from "./lista-produtos/lista-produtos";
import { Footer } from "./footer/footer";

@Component({
  selector: "app-root",
  imports: [RouterOutlet, Navbar, Banner, ListaProdutos, Footer],
  templateUrl: "./app.html",
  styleUrl: "./app.css"
})
export class App {
  protected readonly title = signal("estudo-angular");
}
