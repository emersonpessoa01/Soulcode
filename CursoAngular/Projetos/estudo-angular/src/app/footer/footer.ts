import { Component } from "@angular/core";

@Component({
  selector: "app-footer",
  imports: [],
  templateUrl: "./footer.html",
  styleUrl: "./footer.css"
})
export class Footer {
  nomeDoApp: string = "Soulshop";
  hoje: Date = new Date();
}
