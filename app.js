/*var main = function () {
  "use strict";

  $(".tabs a:nth-child(1)").on("click", function () {
    // делаем все вкладки неактивными
    $(".tabs span").removeClass("active");
    // делаем активной первую вкладку
    $(".tabs a:nth-child(1) span").addClass("active");
    // очищаем основное содержание чтобы переопределить его
    $("main.content").empty();
    // возвращаем false так как мы не переходим по ссылке
    return false;
  });

  $(".tabs a:nth-child(2)").on("click", function () {
    $(".tabs span").removeClass("active");
    $(".tabs a:nth-child(2) span").addClass("active");
    $("main.content").empty();
    return false;
  });

  $(".tabs a:nth-child(3)").on("click", function () {
    $(".tabs span").removeClass("active");
    $(".tabs a:nth-child(3) span").addClass("active"); // исправлено: добавил цифру 3
    $("main.content").empty();
    return false;
  });
};
*/

/*
var main = function () {
  "use strict";

  [1, 2, 3].forEach(function (index) {
    $(".tabs a:nth-child(" + index + ")").on("click", function () {
      $(".tabs span").removeClass("active");
      $(".tabs a:nth-child(" + index + ") span").addClass("active");
      $("main.content").empty();
      return false;
    });
  });
};

var main = function () {
  "use strict";
  
  $(".tabs a").on("click", function() {
    $(".tabs span").removeClass("active");
    $(this).find("span").addClass("active");
    $("main.content").empty();
    return false;
  });
}; */
/*
$(document).ready(function () {
  $(".tabs a").on("click", function () {
    $(".tabs span").removeClass("active");
    $(this).find("span").addClass("active");
    $("content").empty();
    return false;
  });
});
*/
/*
$(document).ready(function () {
  $(".tabs a").on("click", function () {
    $(".tabs span").removeClass("active");
    $(this).find("span").addClass("active");

    var tabText = $(this).find("span").text();

    $(".content").empty(); // очищаем

    // Добавляем разный контент в зависимости от вкладки
    if (tabText === "Новые") {
      $(".content").html(
        "<ul><li>Новая задача 1</li><li>Новая задача 2</li></ul>",
      );
    } else if (tabText === "Старые") {
      $(".content").html(
        "<ul><li>Старая задача 1</li><li>Старая задача 2</li></ul>",
      );
    } else if (tabText === "Добавить") {
      $(".content").html(
        "<form><input type='text' placeholder='Новая задача'><button>Добавить</button></form>",
      );
    }

    return false;
  });
});
*/
/*
$(document).ready(function () {
  // Разделяем задачи на новые и старые
  var newTasks = [
    "Купить продукты",
    "Обновить несколько новых задач",
    "Подготовится к лекции",
  ];

  var oldTasks = [
    "Ответить на письма нанимателей",
    "Вывести Грейси на погулку в парк",
    "Закончить писать книгу",
  ];

  // Функция отображения новых задач
  function showNewTasks() {
    $(".content").empty();
    var ul = $("<ul></ul>");

    if (newTasks.length === 0) {
      $(".content").html("<p>Нет новых задач</p>");
      return;
    }

    for (var i = 0; i < newTasks.length; i++) {
      var li = $("<li></li>").text(newTasks[i]);

      // Добавляем кнопку "Выполнено" для перемещения в старые
      var doneBtn = $(
        "<button style='margin-left: 10px;'>✓ Выполнено</button>",
      );
      doneBtn.on(
        "click",
        (function (index) {
          return function () {
            // Перемещаем задачу из новых в старые
            var task = newTasks[index];
            newTasks.splice(index, 1);
            oldTasks.push(task);
            showNewTasks(); // Обновляем список
          };
        })(i),
      );

      li.append(doneBtn);
      ul.append(li);
    }

    $(".content").append(ul);
  }

  // Функция отображения старых задач
  function showOldTasks() {
    $(".content").empty();
    var ul = $("<ul></ul>");

    if (oldTasks.length === 0) {
      $(".content").html("<p>Нет выполненных задач</p>");
      return;
    }

    for (var i = 0; i < oldTasks.length; i++) {
      var li = $("<li></li>").text(oldTasks[i]);
      ul.append(li);
    }

    $(".content").append(ul);
  }

  // Функция отображения формы добавления
  function showAddForm() {
    $(".content").empty();
    var form = $('<form id="addTaskForm"></form>');
    var input = $(
      '<input type="text" id="newTask" placeholder="Введите новую задачу" required style="padding: 5px; width: 250px;">',
    );
    var button = $(
      '<button type="submit" style="margin-left: 10px; padding: 5px 10px;">➕ Добавить</button>',
    );

    form.append(input);
    form.append(button);
    $(".content").append(form);

    // Обработчик отправки формы
    $("#addTaskForm").on("submit", function (e) {
      e.preventDefault();
      var newTask = $("#newTask").val().trim();

      if (newTask !== "") {
        // Добавляем задачу в конец массива новых задач
        newTasks.push(newTask);
        $("#newTask").val("");

        // Показываем сообщение
        var msg = $(
          "<p style='color: green; margin-top: 10px;'>✓ Задача \"" +
            newTask +
            '" добавлена!</p>',
        );
        $(".content").append(msg);

        setTimeout(function () {
          msg.fadeOut(function () {
            $(this).remove();
          });
        }, 2000);

        // Если активна вкладка "Новые", обновляем список
        if ($(".tabs a:nth-child(1) span").hasClass("active")) {
          showNewTasks();
        }
      }

      return false;
    });
  }

  // Обработчики кликов по вкладкам
  $(".tabs a:nth-child(1)").on("click", function () {
    $(".tabs span").removeClass("active");
    $(this).find("span").addClass("active");
    showNewTasks();
    return false;
  });

  $(".tabs a:nth-child(2)").on("click", function () {
    $(".tabs span").removeClass("active");
    $(this).find("span").addClass("active");
    showOldTasks();
    return false;
  });

  $(".tabs a:nth-child(3)").on("click", function () {
    $(".tabs span").removeClass("active");
    $(this).find("span").addClass("active");
    showAddForm();
    return false;
  });

  // Показываем новые задачи при загрузке
  showNewTasks();
});
*/

$(document).ready(function () {
  // ========== ЗАГРУЗКА СОХРАНЁННЫХ ЗАДАЧ ==========
  var newTasks = [];
  var oldTasks = [];

  // Загружаем задачи из localStorage при старте
  function loadTasks() {
    var savedNewTasks = localStorage.getItem("newTasks");
    var savedOldTasks = localStorage.getItem("oldTasks");

    if (savedNewTasks) {
      newTasks = JSON.parse(savedNewTasks);
    } else {
      // Начальные задачи, если ничего не сохранено
      newTasks = [
        "Купить продукты",
        "Обновить несколько новых задач",
        "Подготовится к лекции",
      ];
    }

    if (savedOldTasks) {
      oldTasks = JSON.parse(savedOldTasks);
    } else {
      oldTasks = [
        "Ответить на письма нанимателей",
        "Вывести Грейси на прогулку в парк",
        "Закончить писать книгу",
      ];
    }
  }

  // Сохраняем задачи в localStorage
  function saveTasks() {
    localStorage.setItem("newTasks", JSON.stringify(newTasks));
    localStorage.setItem("oldTasks", JSON.stringify(oldTasks));

    // Обновляем счётчик
    updateTaskCounter();
  }

  // Обновляем счётчик задач
  function updateTaskCounter() {
    // Создаём или обновляем счётчик в заголовке
    if ($(".task-counter").length === 0) {
      $("header .container").append(
        '<span class="task-counter" style="margin-left: 20px; background: #007bff; color: white; padding: 5px 10px; border-radius: 20px; font-size: 14px;"></span>',
      );
    }
    var counter = $(".task-counter");
    var activeCount = newTasks.length;
    var completedCount = oldTasks.length;

    counter.text(
      "📋 Активных: " + activeCount + " | ✅ Выполнено: " + completedCount,
    );
  }

  // ========== ОТОБРАЖЕНИЕ ЗАДАЧ ==========

  // Функция поиска
  var searchQuery = "";

  function filterTasks(tasks) {
    if (searchQuery === "") {
      return tasks;
    }
    return tasks.filter(function (task) {
      return task.toLowerCase().indexOf(searchQuery.toLowerCase()) !== -1;
    });
  }

  // Отображение новых задач
  function showNewTasks() {
    $(".content").empty();

    // Добавляем поле поиска
    var searchDiv = $(
      '<div class="search-bar" style="margin-bottom: 20px;"></div>',
    );
    var searchInput = $(
      '<input type="text" id="searchInput" placeholder="🔍 Поиск задач..." style="padding: 8px; width: 250px; border: 1px solid #ccc; border-radius: 4px;">',
    );
    searchDiv.append(searchInput);
    $(".content").append(searchDiv);

    var filteredTasks = filterTasks(newTasks);

    if (filteredTasks.length === 0) {
      if (searchQuery !== "") {
        $(".content").append(
          '<p>😕 Ничего не найдено по запросу "' + searchQuery + '"</p>',
        );
      } else {
        $(".content").append(
          '<p>✨ Нет новых задач! Добавьте что-нибудь на вкладке "Добавить"</p>',
        );
      }
      return;
    }

    var ul = $("<ul style='list-style: none; padding: 0;'></ul>");

    for (var i = 0; i < filteredTasks.length; i++) {
      (function (index) {
        // Находим реальный индекс в оригинальном массиве
        var realIndex = newTasks.indexOf(filteredTasks[index]);

        var li = $(
          "<li style='padding: 10px; margin: 5px 0; background: #f5f5f5; border-radius: 4px; display: flex; align-items: center; justify-content: space-between;'></li>",
        );

        // Текст задачи (сделали редактируемым)
        var taskSpan = $(
          "<span style='flex-grow: 1; cursor: pointer;'></span>",
        ).text(filteredTasks[index]);

        // Двойной клик для редактирования
        taskSpan.on("dblclick", function () {
          var currentText = $(this).text();
          var input = $(
            "<input type='text' style='width: 70%; padding: 5px;'>",
          ).val(currentText);

          $(this).replaceWith(input);
          input.focus();

          input.on("blur", function () {
            var newText = $(this).val().trim();
            if (newText !== "" && newText !== currentText) {
              newTasks[realIndex] = newText;
              saveTasks();
              showNewTasks(); // Обновляем список
            } else {
              showNewTasks(); // Просто обновляем
            }
          });

          input.on("keypress", function (e) {
            if (e.which === 13) {
              // Enter
              $(this).blur();
            }
          });
        });

        // Кнопка "Выполнено"
        var doneBtn = $(
          "<button style='margin-left: 10px; padding: 5px 10px; background: #28a745; color: white; border: none; border-radius: 4px; cursor: pointer;'>✓ Выполнено</button>",
        );
        doneBtn.on("click", function () {
          var task = newTasks[realIndex];
          newTasks.splice(realIndex, 1);
          oldTasks.push(task);
          saveTasks();
          showNewTasks();
        });

        // Кнопка "Удалить"
        var deleteBtn = $(
          "<button style='margin-left: 5px; padding: 5px 10px; background: #dc3545; color: white; border: none; border-radius: 4px; cursor: pointer;'>🗑 Удалить</button>",
        );
        deleteBtn.on("click", function () {
          if (confirm('Удалить задачу "' + newTasks[realIndex] + '"?')) {
            newTasks.splice(realIndex, 1);
            saveTasks();
            showNewTasks();
          }
        });

        li.append(taskSpan);
        li.append(doneBtn);
        li.append(deleteBtn);
        ul.append(li);
      })(i);
    }

    $(".content").append(ul);

    // Обработчик поиска
    $("#searchInput").on("keyup", function () {
      searchQuery = $(this).val();
      showNewTasks();
    });
  }

  // Отображение старых задач
  function showOldTasks() {
    $(".content").empty();

    var filteredTasks = filterTasks(oldTasks);

    if (filteredTasks.length === 0) {
      if (searchQuery !== "") {
        $(".content").append(
          '<p>😕 Ничего не найдено по запросу "' + searchQuery + '"</p>',
        );
      } else {
        $(".content").append("<p>📦 Нет выполненных задач</p>");
      }
      return;
    }

    var ul = $("<ul style='list-style: none; padding: 0;'></ul>");

    for (var i = 0; i < filteredTasks.length; i++) {
      (function (index) {
        var realIndex = oldTasks.indexOf(filteredTasks[index]);

        var li = $(
          "<li style='padding: 10px; margin: 5px 0; background: #e9ecef; border-radius: 4px; display: flex; align-items: center; justify-content: space-between; text-decoration: line-through; color: #6c757d;'></li>",
        );

        var taskSpan = $("<span style='flex-grow: 1;'></span>").text(
          filteredTasks[index],
        );

        // Кнопка "Восстановить"
        var restoreBtn = $(
          "<button style='margin-left: 10px; padding: 5px 10px; background: #ffc107; color: #000; border: none; border-radius: 4px; cursor: pointer;'>↺ Восстановить</button>",
        );
        restoreBtn.on("click", function () {
          var task = oldTasks[realIndex];
          oldTasks.splice(realIndex, 1);
          newTasks.push(task);
          saveTasks();
          showOldTasks();
        });

        // Кнопка "Удалить навсегда"
        var deleteBtn = $(
          "<button style='margin-left: 5px; padding: 5px 10px; background: #dc3545; color: white; border: none; border-radius: 4px; cursor: pointer;'>🗑 Удалить</button>",
        );
        deleteBtn.on("click", function () {
          if (
            confirm('Удалить задачу "' + oldTasks[realIndex] + '" навсегда?')
          ) {
            oldTasks.splice(realIndex, 1);
            saveTasks();
            showOldTasks();
          }
        });

        li.append(taskSpan);
        li.append(restoreBtn);
        li.append(deleteBtn);
        ul.append(li);
      })(i);
    }

    $(".content").append(ul);
  }

  // ========== ФОРМА ДОБАВЛЕНИЯ ==========
  function showAddForm() {
    $(".content").empty();

    var formDiv = $(
      '<div style="background: #f8f9fa; padding: 20px; border-radius: 8px;"></div>',
    );
    var title = $("<h3>➕ Добавить новую задачу</h3>");
    var form = $('<form id="addTaskForm"></form>');
    var input = $(
      '<input type="text" id="newTask" placeholder="Введите новую задачу..." required style="padding: 10px; width: 70%; border: 1px solid #ccc; border-radius: 4px;">',
    );
    var button = $(
      '<button type="submit" style="margin-left: 10px; padding: 10px 20px; background: #007bff; color: white; border: none; border-radius: 4px; cursor: pointer;">➕ Добавить</button>',
    );

    form.append(input);
    form.append(button);
    formDiv.append(title);
    formDiv.append(form);
    $(".content").append(formDiv);

    $("#addTaskForm").on("submit", function (e) {
      e.preventDefault();
      var newTask = $("#newTask").val().trim();

      if (newTask !== "") {
        newTasks.push(newTask);
        $("#newTask").val("");
        saveTasks();

        var successMsg = $(
          "<p style='color: green; margin-top: 15px; padding: 10px; background: #d4edda; border-radius: 4px;'>✓ Задача \"" +
            newTask +
            '" успешно добавлена!</p>',
        );
        $(".content").append(successMsg);

        setTimeout(function () {
          successMsg.fadeOut(function () {
            $(this).remove();
          });
        }, 2000);
      }

      return false;
    });
  }

  // ========== ОБРАБОТЧИКИ ВКЛАДОК ==========
  $(".tabs a:nth-child(1)").on("click", function () {
    $(".tabs span").removeClass("active");
    $(this).find("span").addClass("active");
    searchQuery = ""; // Сбрасываем поиск
    showNewTasks();
    return false;
  });

  $(".tabs a:nth-child(2)").on("click", function () {
    $(".tabs span").removeClass("active");
    $(this).find("span").addClass("active");
    searchQuery = ""; // Сбрасываем поиск
    showOldTasks();
    return false;
  });

  $(".tabs a:nth-child(3)").on("click", function () {
    $(".tabs span").removeClass("active");
    $(this).find("span").addClass("active");
    showAddForm();
    return false;
  });

  // ========== ЗАПУСК ==========
  loadTasks();
  saveTasks(); // Чтобы сохранить начальные задачи
  showNewTasks();
});
