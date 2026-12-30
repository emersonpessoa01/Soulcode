import { Component } from "@angular/core";
import { FormsModule } from "@angular/forms";

@Component({
  selector: "app-exercicio01",
  imports: [FormsModule],
  templateUrl: "./exercicio01.html",
  styleUrl: "./exercicio01.css"
})
export class Exercicio01 {
  // Exercicio em aula [pause o video]: crie dois inputs
  //receba um nome e um sobrenome e mostre no template;
  //* A concatenação dos dois nomes
  // * As iniciais
  // * A soma do tamanho dos dois nome
  nome: string = "";
  sobrenome: string = "";

  getIniciais(): string {
    if (this.nome.length == 0 || this.sobrenome.length == 0) {
      return "Iniciais inválidas";
    } else {
      return this.nome[0] + "." + this.sobrenome[0];
    }
  }
}
