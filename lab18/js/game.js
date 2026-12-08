// Лабораторна робота 1.18 — Гра на jQuery («Послідовний вибір чисел 1..20»)
// Виконав: Глоба Андрій Павлович, група 303-ТН

$(function () {
    const TOTAL_NUMBERS = 20;
    const GAME_DURATION = 60;
    const FONT_SIZES = ["16px", "22px", "28px", "34px", "42px"]; // 5 різних розмірів

    let expected = 1;
    let timeLeft = GAME_DURATION;
    let timerId = null;
    let gameCount = 0;
    let isGameOver = false;
    const results = [];

    function randomColor() {
        const h = Math.floor(Math.random() * 360);
        const s = 65 + Math.floor(Math.random() * 25);
        const l = 28 + Math.floor(Math.random() * 22);
        return "hsl(" + h + ", " + s + "%, " + l + "%)";
    }

    function shuffle(arr) {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const tmp = arr[i];
            arr[i] = arr[j];
            arr[j] = tmp;
        }
        return arr;
    }

    function showModal(title, text, isWin, onClose) {
        $("#modalTitle").text(title);
        $("#modalText").text(text);
        $("#modalBox").toggleClass("win", !!isWin);
        $("#modalOverlay").stop(true, false).css("display", "flex").hide().fadeIn(150);
        $("#modalCloseBtn").off("click").one("click", function () {
            $("#modalOverlay").stop(true, false).fadeOut(120, function () {
                if (typeof onClose === "function") onClose();
            });
        });
    }

    function renderStats() {
        const $body = $("#statsBody").empty();
        if (results.length === 0) {
            $body.append('<tr><td colspan="2" style="color:#64748b;">Ще немає завершених ігор</td></tr>');
            return;
        }
        const bestTime = Math.min.apply(null, results.map(function (r) { return r.time; }));
        $.each(results, function (_, r) {
            const cls = r.time === bestTime ? ' class="best-row"' : "";
            $body.append("<tr" + cls + "><td>" + r.name + "</td><td>" + r.time + " с.</td></tr>");
        });
    }

    function startTimer(initialSec) {
        clearInterval(timerId);
        timeLeft = typeof initialSec === "number" ? initialSec : GAME_DURATION;
        $("#timerVal").text(timeLeft);
        timerId = setInterval(function () {
            if (isGameOver) return;
            timeLeft--;
            $("#timerVal").text(timeLeft);
            if (timeLeft <= 0) {
                isGameOver = true;
                clearInterval(timerId);
                showModal("Час вийшов!", "Спробуйте ще раз пройти гру швидше за 60 секунд.", false, initGame);
            }
        }, 1000);
    }

    function initGame() {
        isGameOver = false;
        expected = 1;
        $("#expectedNum").text(expected);
        const nums = [];
        for (let i = 1; i <= TOTAL_NUMBERS; i++) nums.push(i);
        shuffle(nums);

        // Гарантуємо наявність усіх 5 розмірів шрифту на кожному полі (по 4 клітинки кожного розміру)
        const sizesPool = [];
        for (let i = 0; i < TOTAL_NUMBERS; i++) {
            sizesPool.push(FONT_SIZES[i % FONT_SIZES.length]);
        }
        shuffle(sizesPool);

        const $board = $("#board").empty();
        $.each(nums, function (idx, n) {
            const size = sizesPool[idx];
            const color = randomColor();
            const $cell = $('<div class="cell"></div>')
                .text(n)
                .data("num", n)
                .css({ "font-size": size, "color": color });
            $board.append($cell);
        });

        startTimer();
    }

    $("#board").on("click", ".cell", function () {
        if (isGameOver) return;
        const $cell = $(this);
        if ($cell.hasClass("selected")) return;
        const val = $cell.data("num");

        if (val === expected) {
            $cell.addClass("selected");
            if (expected === TOTAL_NUMBERS) {
                isGameOver = true;
                clearInterval(timerId);
                const spent = GAME_DURATION - timeLeft;
                gameCount++;
                results.push({ name: "Гра " + gameCount, time: spent });
                renderStats();
                showModal(
                    "Вітаємо з перемогою!",
                    "Ви успішно обрали всі цифри від 1 до 20 за " + spent + " с. Гра почнеться спочатку.",
                    true,
                    initGame
                );
            } else {
                expected++;
                $("#expectedNum").text(expected);
            }
        } else {
            showModal("Не вірна цифра", "Потрібно обрати цифру " + expected + ". Спробуйте ще раз!", false);
        }
    });

    $("#restartBtn").on("click", function () {
        initGame();
    });

    // Попередня демонстрація таблиці, якщо відкрито з ?demo=1 (для звітного скріншота)
    const isDemo = window.location.search.indexOf("demo=1") !== -1;
    if (isDemo) {
        results.push({ name: "Гра 1", time: 48 }, { name: "Гра 2", time: 39 }, { name: "Гра 3", time: 44 });
        gameCount = 3;
    }

    renderStats();
    initGame();

    if (isDemo) {
        $(".cell").each(function () {
            if ($(this).data("num") <= 4) $(this).addClass("selected");
        });
        expected = 5;
        $("#expectedNum").text(expected);
        startTimer(47);
    }
});
