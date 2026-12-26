import { Banner } from "./banner/banner";
import { Component, signal } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { Navbar } from "./navbar/navbar";
import { ListaProdutos } from "./lista-produtos/lista-produtos";

@Component({
  selector: "app-root",
  imports: [RouterOutlet, Navbar, Banner, ListaProdutos],
  templateUrl: "./app.html",
  styleUrl: "./app.css"
})
export class App {
  protected readonly title = signal("estudo-angular");
}
