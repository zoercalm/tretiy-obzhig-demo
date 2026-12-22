// Главная: клик «Записаться»
document.querySelectorAll("[data-signup]").forEach((link) => {
  link.addEventListener("click", (event) => {
    visitParams({ "Кнопка «Записаться»": link.dataset.signup });
    if (event.ctrlKey || event.metaKey || event.shiftKey) return goal("click_signup");
    event.preventDefault();
    goal("click_signup", () => { location.href = link.href; });
  });
});

// Форма
const form = document.getElementById("signup");
if (form) {
  const fields = [...form.querySelectorAll("[data-field]")];
  const sent = new Set();
  let started = false;
  let sending = false;

  // Каждое действие с полем отправляем один раз за просмотр страницы
  const track = (field, action) => {
    const key = field.id + action;
    if (sent.has(key)) return;
    sent.add(key);
    visitParams({ "Форма заявки": { [field.dataset.field]: action } });
  };

  const showError = (field, text) => {
    document.getElementById(field.id + "-error").textContent = text;
    if (text) field.setAttribute("aria-invalid", "true");
    else field.removeAttribute("aria-invalid");
  };

  // Занятие уже выбрано на главной
  const course = new URLSearchParams(location.search).get("course");
  if ([...form.course.options].some((option) => option.value === course)) form.course.value = course;

  fields.forEach((field) => {
    field.addEventListener("focus", () => track(field, "зашли в поле"));
    field.addEventListener("input", () => {
      if (!started) { started = true; goal("form_start"); }
      if (field.validity.valid) showError(field, "");
    });
    field.addEventListener("change", () => {
      if (field.validity.valid) track(field, "заполнили");
    });
    // Браузер не даёт отправить форму с ошибкой: показываем свой текст рядом с полем
    field.addEventListener("invalid", (event) => {
      event.preventDefault();
      showError(field, field.dataset.error);
      track(field, field.validity.valueMissing ? "пусто при отправке" : "ошибка в формате");
      if (field === fields.find((item) => !item.validity.valid)) field.focus();
    });
  });

  // submit срабатывает только на форме без ошибок. Данные никуда не отправляем и в адрес не кладём.
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (sending) return;
    sending = true;
    goal("form_submit", () => { location.href = "thanks.html"; });
  });

  // Вернулись кнопкой «Назад»: форму снова можно отправить
  window.addEventListener("pageshow", () => { sending = false; });
}
