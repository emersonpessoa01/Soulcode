import { Component } from "@angular/core";

@Component({
  selector: "app-produto",
  imports: [],
  templateUrl: "./produto.html",
  styleUrl: "./produto.css"
})
export class Produto {
  nomeDoProduto: string = "Produto Top";
  preco: number = 20.0;
  linkImagem: string = "https://picsum.photos/200";

  largura: number = 200.0;
  altura: number = 300.0;

  adicionarProduto() {
    this.largura += 15;
    this.altura += 15;
    alert("Produto adicionado ao carrinho!");
  }
}
