import { Component } from "@angular/core";

@Component({
  selector: "app-diretivas",
  imports: [],
  templateUrl: "./diretivas.html",
  styleUrl: "./diretivas.css"
})
export class Diretivas {
  estaLigado: boolean = false;
  counter: number = 0;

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
}
