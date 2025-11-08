// Ждём, пока загрузится DOM
$(document).ready(function () {
  // 1. Изменение текста заголовка
  $("#changeTextBtn").on("click", function () {
    $("#title").text("Заголовок изменён с помощью jQuery 🙌");
  });

  // 2. Скрыть/показать описание с анимацией
  $("#toggleDescBtn").on("click", function () {
    $("#description").slideToggle(300);
  });

  // 3. Добавление новых элементов в список
  $("#addItemBtn").on("click", function () {
    const count = $("#items li").length + 1;
    $("#items").append(`<li class="item">Новый элемент ${count}</li>`);
  });

  // 4. Делегирование событий: клик по элементу списка
  $("#items").on("click", ".item", function () {
    $(this).toggleClass("active");
  });
});
