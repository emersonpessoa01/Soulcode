import { Component } from "@angular/core";

@Component({
  selector: "app-produto",
  imports: [],
  templateUrl: "./produto.html",
  styleUrl: "./produto.css"
})
export class Produto {
  nomeDoProduto: string = "Produto Top";
  preco:number = 20.00;
  linkImagem:string = "https://picsum.photos/200/300";
}
