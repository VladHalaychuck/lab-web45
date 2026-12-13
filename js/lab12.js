function checkFields() {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    document.getElementById("sendButton").disabled =
        username === "" || password === "";
}

function formSubmit() {
    alert("Дані форми введено.");
    return true;
}

function handleSelect() {
    const cityList = document.getElementById("cityList");

    document.getElementById("deleteCity").disabled =
        cityList.selectedIndex === 0;
}

function addToList() {
    const input = document.getElementById("newCity");
    const cityList = document.getElementById("cityList");
    const cityName = input.value.trim();

    if (cityName === "") {
        alert("Введіть назву міста.");
        return;
    }

    const option = document.createElement("option");
    option.value = cityName;
    option.textContent = cityName;

    cityList.appendChild(option);
    input.value = "";
}

function deleteItem() {
    const cityList = document.getElementById("cityList");

    if (cityList.selectedIndex > 0) {
        cityList.remove(cityList.selectedIndex);
        handleSelect();
    }
}

function hideDisplay() {
    const rows = document.querySelectorAll("#demoTable tr");

    rows.forEach((row, index) => {
        if (index > 0) {
            row.style.display = "none";
        }
    });
}

function hideVisibility() {
    const rows = document.querySelectorAll("#demoTable tr");

    rows.forEach((row, index) => {
        if (index > 0) {
            row.style.visibility = "hidden";
        }
    });
}

function showRows() {
    const rows = document.querySelectorAll("#demoTable tr");

    rows.forEach(row => {
        row.style.display = "";
        row.style.visibility = "visible";
    });
}


function checkRegister() {
    const name = document.getElementById("regName").value.trim();
    const password = document.getElementById("regPassword").value;
    const repeatPassword = document.getElementById("regPasswordRepeat").value;
    const city = document.getElementById("regCity").value;

    const button = document.getElementById("registerButton");
    const hint = document.getElementById("registerHint");

    const messages = [];

    if (name === "") {
        messages.push("введіть ім'я користувача");
    }

    if (password === "") {
        messages.push("введіть пароль");
    }

    if (repeatPassword === "") {
        messages.push("повторіть пароль");
    } else if (password !== repeatPassword) {
        messages.push("паролі не збігаються");
    }

    if (city === "") {
        messages.push("оберіть місто");
    }

    button.disabled = messages.length > 0;

    if (messages.length > 0) {
        hint.textContent = "Необхідно: " + messages.join("; ") + ".";
    } else {
        hint.textContent = "Усі дані введено правильно. Можна реєструватися.";
    }
}

function registerSubmit() {
    alert("Дані прийнято!");
    return false;
}


// Заміна символів із використанням прапорців регулярного виразу
const originalSampleText =
    "Кожен студент групи СІс-31 вивчає JavaScript з посмішкою на обличчі.";

function replaceSymbols() {
    const flags = document.getElementById("regexFlags").value;
    const regex = new RegExp("s", flags);

    document.getElementById("replaceResult").textContent =
        originalSampleText.replace(regex, "1");
}

function resetSampleText() {
    document.getElementById("replaceResult").textContent = "";
}

// Перевірка мобільного номера українських операторів
function isMobilePhone(phone) {
    phone = phone.replace(/[\s\-()]/g, "");

    return /^(\+?38|8)?(050|063|066|067|068|073|075|091|092|093|094|095|096|097|098|099)\d{7}$/.test(phone);
}

function testMobilePhone() {
    const value = document.getElementById("mobilePhone").value;

    document.getElementById("mobileResult").textContent =
        isMobilePhone(value) ? "Номер телефону правильний." : "Неправильний номер телефону.";
}

// Перевірка поштового індексу Львова
function isLvivIndex(index) {
    return /^79\d{3}$/.test(index);
}

function testLvivIndex() {
    const value = document.getElementById("cityIndex").value;

    document.getElementById("indexResult").textContent =
        isLvivIndex(value) ? "Індекс правильний." : "Індекс неправильний.";
}

// Перевірка міського номера Львова
function isLvivPhone(phone) {
    phone = phone.replace(/[\s\-()]/g, "");

    return /^(032)?\d{7}$/.test(phone);
}

function testLvivPhone() {
    const value = document.getElementById("cityPhone").value;

    document.getElementById("cityPhoneResult").textContent =
        isLvivPhone(value) ? "Номер правильний." : "Номер неправильний.";
}

// Видалення пробілів на початку та в кінці
function trimSpaces(text) {
    return text.replace(/^\s+|\s+$/g, "");
}

function testTrimSpaces() {
    const value = document.getElementById("spaceText").value;

    document.getElementById("spaceResult").textContent =
        trimSpaces(value);
}

// Видалення HTML-тегів p, font, br, hr
function removeTags(text) {
    return text.replace(/<\/?(p|font|br|hr)\b[^>]*>/gi, "");
}

function testRemoveTags() {
    const value = document.getElementById("htmlText").value;

    document.getElementById("htmlResult").textContent =
        removeTags(value);
}

// Перевірка додатного цілого числа
function testInteger() {
    const value = document.getElementById("integerValue").value;

    document.getElementById("integerResult").textContent =
        /^[1-9]\d*$/.test(value) ? "Число правильне." : "Введіть додатне ціле число.";
}

// Перевірка електронної пошти
function testEmail() {
    const value = document.getElementById("emailValue").value;

    document.getElementById("emailResult").textContent =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
            ? "Адреса електронної пошти правильна."
            : "Неправильна адреса електронної пошти.";
}

// Видалення HTML-коментарів
function removeComments(text) {
    return text.replace(/<!--[\s\S]*?-->/g, "");
}

function testRemoveComments() {
    const value = document.getElementById("commentText").value;

    document.getElementById("commentResult").textContent =
        removeComments(value);
}

// Перевірка року в діапазоні 1900–2099
function isYear(year) {
    return /^(19|20)\d{2}$/.test(year);
}

function testYear() {
    const value = document.getElementById("yearValue").value;

    document.getElementById("yearResult").textContent =
        isYear(value) ? "Рік правильний." : "Введіть рік від 1900 до 2099.";
}
