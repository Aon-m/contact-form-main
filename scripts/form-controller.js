import FormView from "./form-view.js";

class FormController {
  constructor() {
    this.view = new FormView();
    this.form = document.querySelector("form");
    this.dialog = document.querySelector("dialog");
    this.inputs = document.querySelectorAll("[data-form]");
    this.onClick();
  }

  onClick() {
    this.form.addEventListener("submit", (e) => {
      e.preventDefault();

      this.submit();
    });
    this.dialog.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        this.close();
        this.clear();
      }
    });
    this.inputs.forEach((input) => {
      input.addEventListener("click", () => this.clear());
    });
  }

  open() {
    this.dialog.show();
  }

  close() {
    this.dialog.close();
  }

  submit() {
    if (!this.validation()) return;
    this.open();
    this.clear();
    this.form.reset();

    setTimeout(() => {
      this.close();
    }, 3000);
  }

  clear() {
    this.view.fixAllError();
  }

  validation() {
    let isValid = true;

    this.inputs.forEach((input) => {
      if (input.type === "radio" || input.type === "checkbox") return;

      const valid = input.value.trim().length > 0;

      if (!valid) {
        this.view.error(input.name, true);
        isValid = false;
      } else {
        this.view.fixError(input.name, false);
      }
    });

    const radioChecked = document.querySelector('input[name="query"]:checked');

    if (!radioChecked) {
      this.view.error("query", true);
      isValid = false;
    } else {
      this.view.fixError("query", false);
    }

    const consent = document.querySelector('input[name="consent"]');

    if (!consent.checked) {
      this.view.error("consent", true);
      isValid = false;
    } else {
      this.view.fixError("consent", false);
    }

    return isValid;
  }
}

export default FormController;
