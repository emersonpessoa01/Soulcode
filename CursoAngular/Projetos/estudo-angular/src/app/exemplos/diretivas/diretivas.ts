import { Component } from "@angular/core";
import { Aluno } from "../aluno";
import { FormsModule } from "@angular/forms";
import { NgClass, NgStyle } from "@angular/common";

@Component({
  selector: "app-diretivas",
  imports: [FormsModule, NgClass, NgStyle],
  templateUrl: "./diretivas.html",
  styleUrl: "./diretivas.css"
})
export class Diretivas {
  estaLigado: boolean = false;
  counter: number = 0;
  listaCompras: string[] = ["Arroz", "Feijão", "Macarrão", "Carne", "Frango"];

  toggle() {
    this.estaLigado = !this.estaLigado;
  }
  incrementar() {
    this.counter++;
  }
  decrementar() {
    if (this.counter > 0) {
      this.counter--;
    }
  }

  alunos: Aluno[] = [
    {
      nome: "Emerson Pessoa",
      email: "eme@gmail.com",
      media: 6.5
    },
    {
      nome: "Nalva Pessoa",
      email: "nalva@gmail.com",
      media: 8.7
    },
    {
      nome: "Samuel Pessoa",
      email: "sam@gmail.com",
      media: 10.0
    }
  ];
  alertar(aluno: Aluno) {
    alert(
      `Aluno: ${aluno.nome} - Email: ${aluno.email} - Média: ${aluno.media}`
    );
  }
  opcoes: string[] = ["gatinho", "cachorrinho", "passarinho", "peixinho"];

  opcaoSelecionada: string = "nenhum";

  linhaHover: number | null = null;

  corRealce = "2px dashed #4caf50";
}
