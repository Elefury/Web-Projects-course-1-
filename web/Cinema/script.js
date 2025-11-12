const form = document.getElementById('form');
form.addEventListener('submit', getFormValue);

let films = [
    { lable: "Зеленая миля", drama: true, fant: false, adven: false, crime: true, comedy: false },
    { lable: "Властелин колец: Две крепости", drama: true, fant: true, adven: true, crime: false, comedy: false },
    { lable: "Криминальное чтиво", drama: true, fant: false, adven: false, crime: true, comedy: false },
    { lable: "Иван Васильевич меняет профессию", drama: false, fant: true, adven: true, crime: false, comedy: true },
    { lable: "Форрест Гамп", drama: true, fant: false, adven: false, crime: false, comedy: true },
    { lable: "Интерстеллар", drama: true, fant: true, adven: true, crime: false, comedy: false },
    { lable: "Назад в будущее", drama: false, fant: true, adven: true, crime: false, comedy: true },
    { lable: "Гладиатор", drama: true, fant: false, adven: true, crime: false, comedy: false },
    { lable: "Джентльмены удачи", drama: true, fant: false, adven: false, crime: true, comedy: true },
    { lable: "Москва слезам не верит", drama: true, fant: false, adven: false, crime: false, comedy: true },
    { lable: "Матрица", drama: false, fant: true, adven: true, crime: false, comedy: false },
    { lable: "Брат", drama: true, fant: false, adven: false, crime: true, comedy: false },
    { lable: "Они сражались за Родину", drama: true, fant: false, adven: false, crime: false, comedy: false },
    { lable: "Остров сокровищ", drama: false, fant: false, adven: true, crime: false, comedy: true },
    { lable: "Крестный отец", drama: true, fant: false, adven: false, crime: true, comedy: false },
    { lable: "Побег из Шоушенка", drama: true, fant: false, adven: false, crime: true, comedy: false },
    { lable: "Начало", drama: true, fant: true, adven: true, crime: false, comedy: false },
    { lable: "Король Лев", drama: true, fant: false, adven: true, crime: false, comedy: true },
    { lable: "Титаник", drama: true, fant: false, adven: false, crime: false, comedy: false },
    { lable: "Пираты Карибского моря", drama: false, fant: true, adven: true, crime: false, comedy: true },
    { lable: "Один дома", drama: false, fant: false, adven: false, crime: false, comedy: true },
    { lable: "Гарри Поттер и философский камень", drama: false, fant: true, adven: true, crime: false, comedy: false },
    { lable: "Леон", drama: true, fant: false, adven: false, crime: true, comedy: false },
    { lable: "Джокер", drama: true, fant: false, adven: false, crime: true, comedy: false },
    { lable: "Достучаться до небес", drama: true, fant: false, adven: true, crime: false, comedy: true }
];

function getFormValue(event) {
    event.preventDefault();
    
    const drama = form.querySelector('[name="drama"]');
    const fant = form.querySelector('[name="fant"]');
    const adven = form.querySelector('[name="adven"]');
    const crime = form.querySelector('[name="crime"]');
    const comedy = form.querySelector('[name="comedy"]');

    localStorage["drama"] = drama.checked;
    localStorage["fant"] = fant.checked;
    localStorage["adven"] = adven.checked;
    localStorage["crime"] = crime.checked;
    localStorage["comedy"] = comedy.checked;

    form.classList.toggle("nonee");
    
    const selectedGenres = {
        drama: drama.checked,
        fant: fant.checked,
        adven: adven.checked,
        crime: crime.checked,
        comedy: comedy.checked
    };

    const matchedFilms = findMatchingFilms(selectedGenres);
    displayResults(matchedFilms, selectedGenres);
    
    document.querySelector("#clear").classList.toggle("nonee");
    document.querySelector(".showresult").classList.toggle("nonee");
}

function findMatchingFilms(selectedGenres) {
    const selectedCount = Object.values(selectedGenres).filter(Boolean).length;
    
    return films.filter(film => {
        if (selectedCount === 0) {
            return true;
        }

        let matchScore = 0;
        let totalPossible = 0;

        for (const genre in selectedGenres) {
            if (selectedGenres[genre]) {
                totalPossible++;
                if (film[genre] === selectedGenres[genre]) {
                    matchScore++;
                }
            }
        }

        const matchPercentage = matchScore / totalPossible;
        return matchPercentage >= 0.65; // если есть минимум 65% совпадений, возвращаем
    });
}

function displayResults(matchedFilms, selectedGenres) {
    const resultsContainer = document.querySelector(".showresult");
    const selectedCount = Object.values(selectedGenres).filter(Boolean).length;
    
    let str = `<h3>🔎 Найдено фильмов: ${matchedFilms.length}</h3>`;
    
    if (selectedCount === 0) {
        str += `<p class="text-muted">Вы не выбрали ни одного жанра. Показываем все фильмы:</p>`;
    } else {
        const selectedGenresText = Object.keys(selectedGenres)
            .filter(genre => selectedGenres[genre])
            .map(genre => getGenreName(genre))
            .join(', ');
        str += `<p class="text-muted">Выбранные жанры: ${selectedGenresText}</p>`;
    }
    
    if (matchedFilms.length > 0) {
        str += `<ul class="film-list">`;
        matchedFilms.forEach(film => {
            const filmGenres = [];
            if (film.drama) filmGenres.push("Драма");
            if (film.fant) filmGenres.push("Фэнтези");
            if (film.adven) filmGenres.push("Приключения");
            if (film.crime) filmGenres.push("Криминал");
            if (film.comedy) filmGenres.push("Комедия");
            
            str += `
                <li class="film-item">
                    <strong>🎬 ${film.lable}</strong><br>
                    <small>Жанры: ${filmGenres.join(', ') || 'Не указаны'}</small>
                </li>
            `;
        });
        str += `</ul>`;
    } else {
        str += `<div class="alert alert-warning">
            <strong>😔 Фильмы не найдены</strong><br>
            Попробуйте изменить комбинацию жанров
        </div>`;
    }
    
    resultsContainer.innerHTML = str;
}

function getGenreName(genreKey) {
    const genreNames = {
        drama: "Драма",
        fant: "Фэнтези",
        adven: "Приключения",
        crime: "Криминал",
        comedy: "Комедия"
    };
    return genreNames[genreKey] || genreKey;
}

// Очистка и перезагрузка
document.querySelector("#clear").addEventListener("click", () => {
    localStorage.clear();
    window.location.href = "index.html";
});

// Восстановление состояния чекбоксов при загрузке
document.addEventListener('DOMContentLoaded', function() {
    const checkboxes = ['drama', 'fant', 'adven', 'crime', 'comedy'];
    checkboxes.forEach(genre => {
        const checkbox = form.querySelector(`[name="${genre}"]`);
        if (localStorage[genre]) {
            checkbox.checked = localStorage[genre] === 'true';
        }
    });
});