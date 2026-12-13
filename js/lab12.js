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
