export default class FormView {
  constructor() {
    this.messages = document.querySelectorAll("[data-error]");
    this.inputs = document.querySelectorAll("[data-form]");
    this.rated = document.querySelector("#rated");
  }

  select(button) {
    this.inputs.forEach((btn) => {
      btn.classList.remove("button--selected");
      btn.setAttribute("aria-checked", "false");
    });

    button.classList.add("button--selected");
    button.setAttribute("aria-checked", "true");
  }

  deselect() {
    this.inputs.forEach((btn) => {
      btn.classList.remove("button--selected");
      btn.setAttribute("aria-checked", "false");
    });
  }

  push(rating) {
    this.rated.textContent = rating;
  }

  error(name, invalid) {
    if (!invalid) return false;

    const input = document.querySelectorAll(`[name="${name}"]`);
    const message = document.querySelectorAll(`[data-error="${name}"]`);

    if (!input || !message) return false;

    input.forEach((i) => i.classList.add("error__input"));
    message.forEach((m) => m.classList.remove("hidden"));

    return true;
  }

  fixError(name, invalid) {
    if (invalid) return false;

    const input = document.querySelectorAll(`[name="${name}"]`);
    const message = document.querySelectorAll(`[data-error="${name}"]`);

    if (!input || !message) return false;

    input.forEach((i) => i.classList.remove("error__input"));
    message.forEach((m) => m.classList.add("hidden"));
  }

  fixAllError() {
    this.inputs.forEach((input) => input.classList.remove("error__input"));
    this.messages.forEach((message) => message.classList.add("hidden"));
  }
}
