import { afterNextRender, Component } from "@angular/core";

@Component({
  selector: "app-navbar",
  standalone: true,
  imports: [],
  templateUrl: "./navbar.html",
  styleUrl: "./navbar.css"
})
export class Navbar {
  constructor() {
    afterNextRender(() => {
      const navbarToggler = document.querySelector(".navbar-toggler");
      const navbarCollapse = document.querySelector(".navbar-collapse");

      if (navbarToggler && navbarCollapse) {
        navbarToggler.addEventListener("click", () => {
          navbarCollapse.classList.toggle("show");
        });
      }
    });
  }
}
