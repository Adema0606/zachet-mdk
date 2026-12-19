// массив оборудования
var equipment = [
    { name: "Графический планшет", code: "G-12", category: "Графика", inStock: true, description: "Планшет для рисования и дизайна." },
    { name: "Фотоаппарат", code: "F-07", category: "Фото", inStock: true, description: "Профессиональный фотоаппарат для съёмки." },
    { name: "Колонка", code: "S-33", category: "Звук", inStock: false, description: "Портативная колонка с Bluetooth." },
    { name: "Монитор", code: "M-19", category: "Экраны", inStock: true, description: "Монитор 24 дюйма для работы." },
    { name: "Робот-пылесос", code: "R-05", category: "Техника", inStock: false, description: "Автоматический пылесос для уборки." }
];

// элементы страницы доб
var categorySelect = document.getElementById("categorySelect");
var inStockCheckbox = document.getElementById("inStockCheckbox");
var catalogDiv = document.getElementById("catalog");
var showNamesBtn = document.getElementById("showNamesBtn");
var namesResult = document.getElementById("namesResult");
var codeInput = document.getElementById("codeInput");
var searchBtn = document.getElementById("searchBtn");
var searchResult = document.getElementById("searchResult");

    


var added = [];

for (var i = 0; i < equipment.length; i++) {
    var cat = equipment[i].category;

    if (added.indexOf(cat) === -1) {
        added.push(cat);

        var option = document.createElement("option");
        option.value = cat;
        option.textContent = cat;
        categorySelect.appendChild(option);
    }
}


function getFiltered() {
    var selectedCategory = categorySelect.value;
    var onlyInStock = inStockCheckbox.checked;

    return equipment.filter(function(item) {
        var categoryMatch = selectedCategory === "all" || item.category === selectedCategory;
        var stockMatch = !onlyInStock || item.inStock;
        return categoryMatch && stockMatch;
    });
}




// вывод каталога
function renderCatalog() {
    var filtered = getFiltered();
    catalogDiv.innerHTML = "";

    if (filtered.length === 0) {
        catalogDiv.innerHTML = '<p class="empty">Оборудование не найдено</p>';
        return;
    }

    var template = document.getElementById("rowTemplate");


    for (var i = 0; i < filtered.length; i++) {
        var item = filtered[i];
        var clone = template.cloneNode(true);
        clone.style.display = "block";

        clone.querySelector(".name").textContent = item.name;
         clone.querySelector(".code").textContent = item.code;
        clone.querySelector(".category").textContent = item.category;

        var statusSpan = clone.querySelector(".status");
         statusSpan.textContent = item.inStock ? "В наличии" : "Выданоо";
        statusSpan.className = "status " + (item.inStock ? "status-in" : "status-out");

          catalogDiv.appendChild(clone);
    }
}



// фильтры
categorySelect.addEventListener("change", renderCatalog);
inStockCheckbox.addEventListener("change", renderCatalog);

showNamesBtn.addEventListener("click", function() {
    var filtered = getFiltered();

  if (filtered.length === 0) {
        namesResult.textContent = "Оборудование не найдено";
        return;
    }

    var names = filtered.map(function(item) {
        return item.name;
    });

    namesResult.textContent = names.join(", ");
});



// поиск по коду
searchBtn.addEventListener("click", function() {
     var code = codeInput.value;

    var found = equipment.find(function(item) {
        return item.code === code;
    });


    if (found) {
        searchResult.innerHTML =
            "<strong>" + found.name + "</strong>" +
            found.description;
    } else {
        searchResult.textContent = "Предет с таким кодом не найден";
    }
});



renderCatalog();