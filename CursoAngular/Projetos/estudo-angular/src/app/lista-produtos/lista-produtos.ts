import { Component } from "@angular/core";
import { Produto } from "../produto/produto";
import { FormsModule } from "@angular/forms";

@Component({
  selector: "app-lista-produtos",
  imports: [Produto, FormsModule],
  templateUrl: "./lista-produtos.html",
  styleUrl: "./lista-produtos.css"
})
export class ListaProdutos {
  query: string = "batata";
  pesquisar() {
    {
      this.query = "";
    }
  }
}
