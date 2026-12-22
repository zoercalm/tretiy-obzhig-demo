// Номер счётчика Яндекс Метрики. Если поставить null, счётчик не загрузится, события останутся только в консоли.
const COUNTER_ID = 115270251;

if (COUNTER_ID) {
  (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
  m[i].l=1*new Date();k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
  (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");
  ym(COUNTER_ID, "init", { webvisor: true, clickmap: true, trackLinks: true, accurateTrackBounce: true });
}

// Цель. done вызывается после отправки, но не позже чем через 600 мс: переход на страницу не зависнет.
function goal(name, done) {
  console.info("[Метрика] цель:", name);
  let called = false;
  const finish = () => { if (!called) { called = true; if (done) done(); } };
  if (!COUNTER_ID) return finish();
  ym(COUNTER_ID, "reachGoal", name, {}, finish);
  setTimeout(finish, 600);
}

// Параметры визита: что человек сделал. Введённые значения сюда не передаём.
function visitParams(data) {
  console.info("[Метрика] параметры:", JSON.stringify(data));
  if (COUNTER_ID) ym(COUNTER_ID, "params", data);
}
