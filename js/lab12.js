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