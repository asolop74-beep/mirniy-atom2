// Функция открывает нужную страницу по её ID и скрывает главную сетку
function openPage(id) {
    document.getElementById("main-grid").style.display = "none";

    let pages = document.querySelectorAll(".page");
    pages.forEach(p => p.style.display = "none");

    document.getElementById(id).style.display = "block";
}

// Функция возвращает пользователя обратно на главную сетку с карточками
function goBack() {
    document.getElementById("main-grid").style.display = "block";

    let pages = document.querySelectorAll(".page");
    pages.forEach(p => p.style.display = "none");
}