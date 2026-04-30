// Assigning Buttons For Navigation

const dashboardPageBtn = document.getElementById("dashboard-page-btn");
const holidaysPageBtn = document.getElementById("holidays-page-btn");
const eventsPageBtn = document.getElementById("events-page-btn");
const weatherPageBtn = document.getElementById("weather-page-btn");
const weekendsPageBtn = document.getElementById("weekends-page-btn");
const currencyPageBtn = document.getElementById("currency-page-btn");
const sunTimesPageBtn = document.getElementById("sun-times-page-btn");
const myPlansPageBtn = document.getElementById("my-plans-page-btn");
let clearBtn = document.getElementById("clear-selection-btn");

// Assigning Variables For Pages

const dashboardPage = document.getElementById("dashboard-view");
const holidaysPage = document.getElementById("holidays-view");
const eventsPage = document.getElementById("events-view");
const weatherPage = document.getElementById("weather-view");
const weekendsPage = document.getElementById("long-weekends-view");
const currencyPage = document.getElementById("currency-view");
const sunTimesPage = document.getElementById("sun-times-view");
const myPlansPage = document.getElementById("my-plans-view");

const dashboardHeader = document.getElementById("dashboard-title");
const holidaysHeader = document.getElementById("holidays-title");
const eventsHeader = document.getElementById("events-title");
const weatherHeader = document.getElementById("weather-title");
const longWeekendsHeader = document.getElementById("lw-title");
const currencyHeader = document.getElementById("currency-title");
const sunTimesHeader = document.getElementById("sun-times-title");
const myPlansHeader = document.getElementById("my-plans-title");
let headerAction = document.getElementById("header-actions");

// Assigning Variables For Pages Content Container 

let selectedCountryDashboard = document.getElementById("dashboard-country-info");
let holidaysContainer = document.getElementById("holidays-content");
let eventsContainer = document.getElementById("events-content");
let weatherContainer = document.getElementById("weather-content");
let weekendsContainer = document.getElementById("lw-content");
let sunTimesContainer = document.getElementById("sun-times-content");
let myPlansContainer = document.getElementById("plans-content");

// Navigation Buttons Functionality

const pageMap = {
    "dashboard-page-btn": dashboardPage,
    "holidays-page-btn": holidaysPage,
    "events-page-btn": eventsPage,
    "weather-page-btn": weatherPage,
    "weekends-page-btn": weekendsPage,
    "currency-page-btn": currencyPage,
    "sun-times-page-btn": sunTimesPage,
    "my-plans-page-btn": myPlansPage
};

const titleMap = {
    "dashboard-page-btn": dashboardHeader,
    "holidays-page-btn": holidaysHeader,
    "events-page-btn": eventsHeader,
    "weather-page-btn": weatherHeader,
    "weekends-page-btn": longWeekendsHeader,
    "currency-page-btn": currencyHeader,
    "sun-times-page-btn": sunTimesHeader,
    "my-plans-page-btn": myPlansHeader
};

function hideAllTitles() {
    Object.values(titleMap).forEach(title => {
        title.classList.add("hidden");
    });
}

// Get all buttons
const pageButtons = Object.keys(pageMap).map(id => document.getElementById(id));

pageButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        // Reset
        pageButtons.forEach(b => b.classList.remove("active"));
        Object.values(pageMap).forEach(page => page.classList.remove("active"));

        hideAllTitles();

        btn.classList.add("active");
        pageMap[btn.id].classList.add("active");
        titleMap[btn.id].classList.remove("hidden"); 
    });
});

// Assigning Variables For Holidays Added To Plans

let addedHolidays = JSON.parse(localStorage.getItem('addedHolidays')) || [];
let addedLongWeekends = JSON.parse(localStorage.getItem('addedLongWeekends')) || [];
let addedEvents = JSON.parse(localStorage.getItem('addedEvents')) || [];
let TimeContainer = document.getElementById("dashboard-local-time");

function saveHolidaysToLocalStorage() {
    localStorage.setItem('addedHolidays', JSON.stringify(addedHolidays));
}

function saveLongWeekendsToLocalStorage() {
    localStorage.setItem('addedLongWeekends', JSON.stringify(addedLongWeekends));
}

function saveEventsToLocalStorage() {
    localStorage.setItem('addedEvents', JSON.stringify(addedEvents));
}

function saveAllToLocalStorage() {
    saveHolidaysToLocalStorage();
    saveLongWeekendsToLocalStorage();
    saveEventsToLocalStorage();
}

insertAddedPlans()

// Assigning variables For Country Selection

const optionMenu = document.querySelector(".select-menu");
const selectBtn = document.querySelector(".select-btn");
const optionsContainer = document.querySelector(".options")
const selectBtnInner = document.querySelector(".s-btn-inner")
const selectedCountryValue = document.getElementById("selected-country-value");
const selectedDestination = document.getElementById("selected-destination");

let selectedHolidayBadge = document.getElementById("holidays-selection");
let selectedWeekendBadge = document.getElementById("lw-selection");
let selectedSunTimesBadge = document.getElementById("sun-times-selection");
let selectedWeatherBadge = document.getElementById("weather-selection");
let selectedEventsBadge = document.getElementById("events-selection");

// Assigning Variables For Year Selection 

const yearMenu = document.querySelector(".year-select-menu");
const yearBtn = document.querySelector(".year-select-btn");
const yearOptions = document.querySelector(".year-options");
const yearBtnInner = document.querySelector(".year-btn-inner");
let selectedYear = "2026";

// Assigning Variables For City Selection

const cityMenu = document.querySelector(".city-select-menu");
const cityBtn = document.querySelector(".city-select-btn");
const cityBtnInner = document.querySelector(".city-btn-inner");
const cityOptions = document.querySelector(".city-options");

// Declaring Variables For Country Information

let countryValue = "";
let countryName = "";
let countryFlag = "";
let countryCapital = "";
let selectedCountryInfo = null;
let dashboardHtml = null;
let selectedCountryHolidays = null;
let selectedCountryWeekends = null;
let selectedCountryLat = null;
let selectedCountryIng = null;
let selectedCountrySunTimes = null;
let selectedCountryWeather = null;
let selectedCountryEvents = null;
let holidayFavBtn = null;

// Select City Functionality

cityBtn.addEventListener("click", () => {
    cityMenu.classList.toggle("active");
});

cityOptions.addEventListener("click", (e) => {
    const option = e.target.closest(".city-option");
    if (!option) return;

    cityBtnInner.textContent = option.textContent;
    cityMenu.classList.remove("active");
});


// Select Year Functionality

yearBtn.addEventListener("click", () => {
    yearMenu.classList.toggle("active");
});

yearOptions.addEventListener("click", (e) => {
    const option = e.target.closest(".year-option");
    if (!option) return;

    yearBtnInner.textContent = option.textContent;
    yearMenu.classList.remove("active");
});


// Select Menu Functionality

selectBtn.addEventListener("click" , () => {
    optionMenu.classList.toggle("active");
})

// Function To Get Countries Options

function getOptions(countries) {

    countries.forEach(country => {
        optionsContainer.innerHTML += `
            <li class="country-option">
                        <div class="flag-name-part">
                            <img class="option-flag" src="https://flagcdn.com/w40/${String(country.countryCode).toLowerCase()}.png" alt="">
                        <span class="option-text">${country.name}</span>
                        </div>
                        <div class="option-code-part">
                            <span class="country-code-value">${country.countryCode}</span>
                        </div>
                        </li>
            `
    });
    
}

// Function To Get Country Information

async function GetCountryInformation(countryOption) {

    countryName = countryOption.querySelector(".option-text").innerText;
    countryFlag = countryOption.querySelector(".option-flag").src;
    countryValue = countryOption.querySelector(".country-code-value").innerText;

    selectedCountryInfo = await fetchCountryInfo(countryValue);
    selectedCountryHolidays = await fetchCountryHolidays(countryValue);
    selectedCountryWeekends = await fetchCountryLongWeekends(countryValue);

    countryCapital = selectedCountryInfo[0].capital?.[0] || "No capital";

    selectedCountryLat = selectedCountryInfo[0].capitalInfo.latlng[0]
    selectedCountryIng = selectedCountryInfo[0].capitalInfo.latlng[1]

    selectedCountrySunTimes = await fetchCountrySunTimes(selectedCountryLat , selectedCountryIng);
    selectedCountryWeather = await fetchCountryWeather(selectedCountryLat, selectedCountryIng);
    selectedCountryEvents = await fetchCountryEvents(countryCapital , countryValue);


}

// Function to render the selected country and city info
async function renderSelectedCountry() {
    
    // Update the select button
    selectBtnInner.innerHTML = `
        <div class="value-after-selection">
            <img class="option-flag" src="${countryFlag}" />
            <span>${countryName}</span>
        </div>
    `;

    // Update city options
    cityOptions.innerHTML = `
        <li class="city-option">Select City</li>
        <li class="city-option">${countryCapital}</li>
    `;

    cityBtnInner.textContent = countryCapital;
    cityBtnInner.style.color = "#000";

    // Update selected destination info
    selectedDestination.innerHTML = `
        <div class="selected-flag">
            <img id="selected-country-flag" src="${countryFlag}" alt="${countryName}">
        </div>
        <div class="selected-info">
            <span class="selected-country-name" id="selected-country-name">${countryName}</span>
            <span class="selected-city-name" id="selected-city-name">• ${countryCapital}</span>
        </div>
        <button class="clear-selection-btn" id="clear-selection-btn">
            <i class="fa-solid fa-xmark"></i>
        </button>
    `;

    optionMenu.classList.remove("active");

    clearBtn = document.getElementById("clear-selection-btn");
    clearBtn.addEventListener("click", () => {
        clearData();
        console.log("cleared!");
    });
}

// Function To Render Badges 

async function renderBadges() {

    selectedHolidayBadge.innerHTML = `
    
    <div class="current-selection-badge">
                <img src="https://flagcdn.com/w40/${String(countryValue).toLowerCase()}.png" alt="${countryName}" class="selection-flag">
                <span>${countryName}</span>
                <span class="selection-year">2026</span>
                </div>

    `

    selectedWeekendBadge.innerHTML = `
    
        <div class="current-selection-badge">
                <img src="https://flagcdn.com/w40/${String(countryValue).toLowerCase()}.png" alt="${countryName}" class="selection-flag">
                <span>${countryName}</span>
                <span class="selection-year">2026</span>
        </div>
    
    `
    selectedSunTimesBadge.innerHTML = `

    <div class="current-selection-badge">
                <img src="https://flagcdn.com/w40/${String(countryValue).toLowerCase()}.png" alt="${countryName}" class="selection-flag">
                <span>${countryName}</span>
                <span class="selection-city">${countryCapital}</span>
            </div>

    `

    selectedWeatherBadge.innerHTML = `
    
        <div class="current-selection-badge">
                <img src="https://flagcdn.com/w40/${String(countryValue).toLowerCase()}.png" alt="${countryName}" class="selection-flag">
                <span>${countryName}</span>
                <span class="selection-city">${countryCapital}</span>
            </div>
    
    `

    selectedEventsBadge.innerHTML = `
    
    <div class="current-selection-badge">
                <img src="https://flagcdn.com/w40/${String(countryValue).toLowerCase()}.png" alt="${countryName}" class="selection-flag">
                <span>${countryName}</span>
                <span class="selection-city">${countryCapital}</span>
              </div>
    
    `
}

// Event listener to call the render function
optionsContainer.addEventListener("click", async (e) => {
    const countryOption = e.target.closest(".country-option");
    if (!countryOption) return;

    await GetCountryInformation(countryOption);
    await renderSelectedCountry();

    document.getElementById("selected-destination").classList.remove("hidden");
});

// Function To Fetch All Available Countries Names And Codes

async function fetchCountries(){
    const result = await fetch("https://date.nager.at/api/v3/AvailableCountries");
    const data = await result.json();

    return data;
}

// Function To Fetch A Country's Info Based On The Selection

async function fetchCountryInfo(countryValueSelected) {
    const result = await fetch(`https://restcountries.com/v3.1/alpha/${countryValueSelected}`)
    const data = await result.json();

    return data;
}

// Function To Get The Countrie's Capital

async function getCountryCapital(selectedCountryCode) {
    const countryInfo = await fetchCountryInfo(selectedCountryCode.toLowerCase());

    return String(countryInfo[0].capital)
}

// Function To Fetch A Country's Holidays

async function fetchCountryHolidays(selectedCountryCode) {
    const result = await fetch(`https://date.nager.at/api/v3/PublicHolidays/2026/${selectedCountryCode}`)
    const data = await result.json();

    return data;
}

// Function To Fetch A Country's Long Weekends

async function fetchCountryLongWeekends(selectedCountryCode) {
    const result = await fetch(`https://date.nager.at/api/v3/LongWeekend/2026/${selectedCountryCode}`)
    const data = await result.json();

    return data;
}

// Function To Fetch A Country's Sun Times

async function fetchCountrySunTimes(selectedCountryLat, selectedCountryIng) {
    const today = new Date();
    const dateStr = today.toISOString().split('T')[0];

    const result = await fetch(`https://api.sunrise-sunset.org/json?lat=${selectedCountryLat}&lng=${selectedCountryIng}&date=${dateStr}&formatted=0`);
    const data = await result.json();

    return data;
}

// Function To Fetch A Country's Weather

async function fetchCountryWeather(selectedCountryLat, selectedCountryIng) {
    const result = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${selectedCountryLat}&longitude=${selectedCountryIng}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,uv_index&hourly=temperature_2m,weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset&forecast_days=7&timezone=auto`);

    const data = await result.json();
    return data;
}

// Function To Fetch A Country's Events

async function fetchCountryEvents(countryCapital , countryValue) {
const result = await fetch(`https://app.ticketmaster.com/discovery/v2/events.json?apikey=VwECw2OiAzxVzIqnwmKJUG41FbeXJk1y&city=${encodeURIComponent(countryCapital)}&countryCode=${countryValue}&size=20&locale=*`);
    const data = await result.json();
    
    return data;
}

// Function To Update The Dashboard 

async function updateDashboard() {

    console.log("countryValue:", countryValue)

    const country = selectedCountryInfo[0];

    // currencies Styling
    const currencies = country.currencies;
    const currencyCode = Object.keys(currencies)[0];
    const currencyName = currencies[currencyCode].name;
    const currencySymbol = currencies[currencyCode].symbol;
    const formattedCurrency = `${currencyName} (${currencyCode} ${currencySymbol})`;

    // languages Styling
    const languagesHTML = country.languages
        ? Object.values(country.languages)
            .map(lang => `<span class="extra-tag language-tag">${lang}</span>`)
            .join("")
        : "<span class='extra-tag'>Unknown</span>";

    // borders Styling
    const hasBorders = Array.isArray(country.borders) && country.borders.length > 0;

const bordersHTML = hasBorders
    ? country.borders
        .map(code => `<span class="extra-tag border-tag">${code}</span>`)
        .join("")
    : "";

    // Updating the dashboard
    selectedCountryDashboard.innerHTML = `
        <div class="dashboard-country-header">
            <img src="https://flagcdn.com/w160/${country.cca2.toLowerCase()}.png" alt="${country.name.common}" class="dashboard-country-flag">
            <div class="dashboard-country-title">
                <h3>${country.name.common}</h3>
                <p class="official-name">${country.name.official}</p>
                <span class="region"><i class="fa-solid fa-location-dot"></i> ${country.region} • ${country.subregion}</span>
            </div>
        </div>
        <div class="dashboard-local-time" id="dashboard-local-time">
            <div class="local-time-display">
                <i class="fa-solid fa-clock"></i>
                <span class="local-time-value" id="country-local-time">--:--:--</span>
                <span class="local-time-zone">UTC+02:00</span>
            </div>
        </div>
        <div class="dashboard-country-grid">
            <div class="dashboard-country-detail">
                <i class="fa-solid fa-building-columns"></i>
                <span class="label">Capital</span>
                <span class="value">${country.capital[0]}</span>
            </div>
            <div class="dashboard-country-detail">
                <i class="fa-solid fa-users"></i>
                <span class="label">Population</span>
                <span class="value">${country.population.toLocaleString()}</span>
            </div>
            <div class="dashboard-country-detail">
                <i class="fa-solid fa-ruler-combined"></i>
                <span class="label">Area</span>
                <span class="value">${country.area.toLocaleString()} km²</span>
            </div>
            <div class="dashboard-country-detail">
                <i class="fa-solid fa-globe"></i>
                <span class="label">Continent</span>
                <span class="value">${country.continents[0]}</span>
            </div>
            <div class="dashboard-country-detail">
                <i class="fa-solid fa-phone"></i>
                <span class="label">Calling Code</span>
                <span class="value">${country.idd.root}${country.idd.suffixes[0]}</span>
            </div>
            <div class="dashboard-country-detail">
                <i class="fa-solid fa-car"></i>
                <span class="label">Driving Side</span>
                <span class="value">${country.car.side}</span>
            </div>
            <div class="dashboard-country-detail">
                <i class="fa-solid fa-calendar-week"></i>
                <span class="label">Week Starts</span>
                <span class="value">${country.startOfWeek}</span>
            </div>
        </div>
        <div class="dashboard-country-extras">
            <div class="dashboard-country-extra">
                <h4><i class="fa-solid fa-coins"></i> Currency</h4>
                <div class="extra-tags">
                    <span class="extra-tag">${formattedCurrency}</span>
                </div>
            </div>
            <div class="dashboard-country-extra">
                <h4><i class="fa-solid fa-language"></i> Languages</h4>
                <div class="extra-tags">
                    ${languagesHTML}
                </div>
            </div>
            <div id="neighbors" class="dashboard-country-extra">
                <h4><i class="fa-solid fa-map-location-dot"></i> Neighbors</h4>
                <div class="extra-tags">
                    ${bordersHTML}
                </div>
            </div>
        </div>
        <div class="dashboard-country-actions">
            <a href="https://www.google.com/maps/place/${country.name.common}" target="_blank" class="btn-map-link">
                <i class="fa-solid fa-map"></i> View on Google Maps
            </a>
        </div>
    `;

    TimeContainer = document.getElementById("dashboard-local-time");
    const neighborsContainer = document.getElementById("neighbors");

if (!hasBorders && neighborsContainer) {
    neighborsContainer.classList.add("hidden");
}
}

function renderHolidays() {
    const holidays = selectedCountryHolidays;

    holidaysContainer.innerHTML = "";

    holidays.forEach(holiday => {
        const dateObj = new Date(holiday.date);
        const day = dateObj.getDate();
        const month = dateObj.toLocaleString('en-US', { month: 'short' });
        const weekday = dateObj.toLocaleString('en-US', { weekday: 'long' });

        holidaysContainer.innerHTML += `
            <div class="holiday-card">
                <div class="holiday-card-header">
                    <div class="holiday-date-box">
                        <span class="day">${day}</span>
                        <span class="month">${month}</span>
                    </div>
                    <button 
                        class="holiday-action-btn"
                        data-date="${holiday.date}"
                        data-local-name="${holiday.localName}"
                        data-name="${holiday.name}"
                    >
                        <i class="fa-regular fa-heart"></i>
                    </button>
                </div>
                <h3>${holiday.localName}</h3>
                <p class="holiday-name">${holiday.name}</p>
                <div class="holiday-card-footer">
                    <span class="holiday-day-badge">
                        <i class="fa-regular fa-calendar"></i> ${weekday}
                    </span>
                    <span class="holiday-type-badge">${holiday.types[0]}</span>
                </div>
            </div>
        `;
    });
}

holidaysContainer.addEventListener("click", (e) => {
    const btn = e.target.closest(".holiday-action-btn");
    if (!btn) return;

    const holidayData = {
        date: btn.dataset.date,
        localName: btn.dataset.localName,
        name: btn.dataset.name
    };

    const exists = addedHolidays.some(
        h => h.date === holidayData.date && h.name === holidayData.name
    );
    if (exists) {duplicateConfirmation()};
    if (exists) return; // prevent duplicate

    addedHolidays.push(holidayData);
    savedConfirmation();
    insertAddedPlans();
    saveHolidaysToLocalStorage();
});


// Function To Render Long Weekends

function renderLongWeekends() {
    const weekends = selectedCountryWeekends;

    weekendsContainer.innerHTML = "";

    if (!weekends || weekends.length === 0) {
        weekendsContainer.innerHTML = "<p>No long weekends available.</p>";
        return;
    }

    weekends.forEach((weekend, index) => {
        const startDate = new Date(weekend.startDate);
        const endDate = new Date(weekend.endDate);

        const dayCount = weekend.dayCount;

        const startMonth = startDate.toLocaleString("en-US", { month: "short" });
        const endMonth = endDate.toLocaleString("en-US", { month: "short" });

        const daysHTML = [];
        const current = new Date(startDate);

        while (current <= endDate) {
            const dayName = current.toLocaleString("en-US", { weekday: "short" });
            const dayNum = current.getDate();
            const isWeekend = current.getDay() === 0 || current.getDay() === 6;

            daysHTML.push(`
                <div class="lw-day ${isWeekend ? "weekend" : ""}">
                    <span class="name">${dayName}</span>
                    <span class="num">${dayNum}</span>
                </div>
            `);

            current.setDate(current.getDate() + 1);
        }

        weekendsContainer.innerHTML += `
            <div class="lw-card">
                <div class="lw-card-header">
                    <span class="lw-badge">
                        <i class="fa-solid fa-calendar-days"></i> ${dayCount} Days
                    </span>
                    <button
                        class="holiday-action-btn"
                        data-days="${dayCount}"
                        data-start="${weekend.startDate}"
                        data-end="${weekend.endDate}"
                        data-bridge="${weekend.needBridgeDay}"
                    >
                        <i class="fa-regular fa-heart"></i>
                    </button>
                </div>

                <h3>Long Weekend #${index + 1}</h3>

                <div class="lw-dates">
                    <i class="fa-regular fa-calendar"></i>
                    ${startMonth} ${startDate.getDate()}, ${startDate.getFullYear()} - ${endMonth} ${endDate.getDate()}, ${startDate.getFullYear()}
                </div>

                ${
                    weekend.needBridgeDay
                        ? `<div class="lw-info-box warning">
                            <i class="fa-solid fa-circle-exclamation"></i> Requires taking a bridge day off
                           </div>`
                        : `<div class="lw-info-box success">
                            <i class="fa-solid fa-check-circle"></i> No extra days off needed!
                           </div>`
                }

                <div class="lw-days-visual">
                    ${daysHTML.join("")}
                </div>
            </div>
        `;
    });
}

weekendsContainer.addEventListener("click", (e) => {
    const btn = e.target.closest(".holiday-action-btn");
    if (!btn) return;

    const weekendData = {
        days: Number(btn.dataset.days),
        start: btn.dataset.start,
        end: btn.dataset.end,
        bridge: btn.dataset.bridge === "true"
    };

    // prevent duplicates
    const exists = addedLongWeekends.some(w =>
        w.start === weekendData.start && w.end === weekendData.end
    );
    if (exists) {duplicateConfirmation()};
    if (exists) return;

    addedLongWeekends.push(weekendData);
    savedConfirmation();
    insertAddedPlans();
    saveLongWeekendsToLocalStorage();
});

function insertAddedPlans() {
    myPlansContainer.innerHTML = "";

    saveAllToLocalStorage();

    // ---- HOLIDAYS ----
    addedHolidays.forEach(h => {
        myPlansContainer.innerHTML += `
            <div class="plan-card holiday-plan">
                <div class="plan-card-header">
                    <span class="plan-type">HOLIDAY</span>
                    <h4>${h.localName}</h4>
                </div>

                <div class="plan-card-body">
                    <div class="plan-date">
                        <i class="fa-regular fa-calendar"></i> ${h.date}
                    </div>
                    <p class="plan-details">${h.name}</p>
                </div>

                <div class="plan-card-footer">
                    <button class="plan-remove-btn" data-date="${h.date}">
                        <i class="fa-solid fa-xmark"></i> Remove
                    </button>
                </div>
            </div>
        `;
        updatePlansBar()
        updateStatusCard()
    });

    // ---- LONG WEEKENDS ----
    addedLongWeekends.forEach(w => {
        myPlansContainer.innerHTML += `
            <div class="plan-card weekend-plan">
                <div class="plan-card-header">
                    <span class="plan-type">LONG WEEKEND</span>
                    <h4>${w.days} Day Long Weekend</h4>
                </div>

                <div class="plan-card-body">
                    <div class="plan-date">
                        <i class="fa-regular fa-calendar"></i>
                        ${w.start} - ${w.end}
                    </div>
                    <p class="plan-details">
                        ${w.bridge ? "Bridge day needed" : "No bridge day needed"}
                    </p>
                </div>

                <div class="plan-card-footer">
                    <button 
                        class="plan-remove-btn"
                        data-start="${w.start}"
                        data-end="${w.end}"
                    >
                        <i class="fa-solid fa-xmark"></i> Remove
                    </button>
                </div>
            </div>
        `;
    });

    // ---- EVENTS ----
    addedEvents.forEach(e => {
        myPlansContainer.innerHTML += `
            <div class="plan-card event-plan">
                <div class="plan-card-header">
                    <span class="plan-type">EVENT</span>
                    <h4>${e.name}</h4>
                </div>

                <div class="plan-card-body">
                    <div class="plan-date">
                        <i class="fa-regular fa-calendar"></i>
                        ${e.date}${e.time ? ` at ${e.time}` : ""}
                    </div>
                    <p class="plan-details">${e.venue}, ${e.city}</p>
                </div>

                <div class="plan-card-footer">
                    <button class="plan-remove-btn" data-id="${e.id}">
                        <i class="fa-solid fa-xmark"></i> Remove
                    </button>
                </div>
            </div>
        `;
    });
}

function updatePlansBar() {
    const plansBar = document.getElementById("plans-filter-bar");
    if (!plansBar) return;
    plansBar.innerHTML = `
    
        <button class="plan-filter active" data-filter="all">
              <i class="fa-solid fa-layer-group"></i> All
              <span class="filter-count" id="filter-all-count">${addedEvents.length + addedHolidays.length + addedLongWeekends.length}</span>
            </button>
            <button class="plan-filter" data-filter="holiday">
              <i class="fa-solid fa-calendar-check"></i> Holidays
              <span class="filter-count" id="filter-holiday-count">${addedHolidays.length}</span>
            </button>
            <button class="plan-filter" data-filter="event">
              <i class="fa-solid fa-ticket"></i> Events
              <span class="filter-count" id="filter-event-count">${addedEvents.length}</span>
            </button>
            <button class="plan-filter" data-filter="longweekend">
              <i class="fa-solid fa-umbrella-beach"></i> Long Weekends
              <span class="filter-count" id="filter-lw-count">${addedLongWeekends.length}</span>
            </button>
    
    `
}

function updateStatusCard() {
    let statusCard = document.getElementById("stat-card")

    statusCard.innerHTML = `
    
        <div class="stat-icon"><i class="fa-solid fa-heart"></i></div>
              <div class="stat-content">
                <span class="stat-value" id="stat-saved">${addedEvents.length + addedHolidays.length + addedLongWeekends.length}</span>
                <span class="stat-label">Saved Plans</span>
              </div>
    
    `


}

// Event remove buttons
myPlansContainer.addEventListener("click", (e) => {
    const btn = e.target.closest(".plan-remove-btn");
    if (!btn) return;

    Swal.fire({
  title: "Remove Plan?",
  text: "Are you sure you want to remove this plan?",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, remove it!"
}).then((result) => {
  if (result.isConfirmed) {

    // Check which type of plan is being removed
    const parentCard = btn.closest(".plan-card");

    if (parentCard.classList.contains("holiday-plan")) {
        const date = btn.dataset.date;
        addedHolidays = addedHolidays.filter(h => h.date !== date);
        saveHolidaysToLocalStorage();
    }

    if (parentCard.classList.contains("weekend-plan")) {
        const start = btn.dataset.start;
        const end = btn.dataset.end;
        addedLongWeekends = addedLongWeekends.filter(w => !(w.start === start && w.end === end));
        saveLongWeekendsToLocalStorage();
    }

    if (parentCard.classList.contains("event-plan")) {
        const id = btn.dataset.id;
        addedEvents = addedEvents.filter(e => e.id !== id);
        saveEventsToLocalStorage();
    }

    insertAddedPlans();
    updatePlansBar();
    updateStatusCard();

    Swal.fire({
      title: "Deleted!",
      text: "Your Plan has been deleted.",
      icon: "success",
      showConfirmButton: false,
      timer: 1000
    });
  }
});

    
});

function savedConfirmation() {
    Swal.fire({
  position: "center",
  icon: "success",
  title: "saved To Plans",
  showConfirmButton: false,
  timer: 1500
});
}

function duplicateConfirmation() {
    Swal.fire({
  position: "center",
  icon: "warning",
  title: "Already Saved",
  showConfirmButton: false,
  timer: 1500
});
}

// Function To Render Sun Times 

function renderSunTimes() {
    const sun = selectedCountrySunTimes.results;
    const location = cityBtnInner.textContent || countryCapital || "Unknown";
    const dateObj = new Date(); 
    const options = { month: 'long', day: 'numeric', year: 'numeric', weekday: 'long' };
    const formattedDate = dateObj.toLocaleDateString('en-US', options);

    const formatTime = isoStr => new Date(isoStr).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    
// Daylight length in seconds
const daySeconds = sun.day_length; // API gives this in seconds

// Convert to hours and minutes
const dayHours = Math.floor(daySeconds / 3600);
const dayMinutes = Math.floor((daySeconds % 3600) / 60);
const dayLengthStr = `${dayHours}h ${dayMinutes}m`;

// Darkness = total day (86400s) minus daylight
const darkSeconds = 86400 - daySeconds;
const darkHours = Math.floor(darkSeconds / 3600);
const darkMinutes = Math.floor((darkSeconds % 3600) / 60);
const darkStr = `${darkHours}h ${darkMinutes}m`;

// Percentage of daylight
const dayPercentage = ((daySeconds / 86400) * 100).toFixed(1);


    sunTimesContainer.innerHTML = `
        <div class="sun-main-card">
            <div class="sun-main-header">
                <div class="sun-location">
                    <h2><i class="fa-solid fa-location-dot"></i> ${location}</h2>
                    <p>Sun times for your selected location</p>
                </div>
                <div class="sun-date-display">
                    <div class="date">${formattedDate.split(', ')[1]}, ${formattedDate.split(', ')[2]}</div>
                    <div class="day">${formattedDate.split(', ')[0]}</div>
                </div>
            </div>

            <div class="sun-times-grid">
                <div class="sun-time-card dawn">
                    <div class="icon"><i class="fa-solid fa-moon"></i></div>
                    <div class="label">Dawn</div>
                    <div class="time">${formatTime(sun.civil_twilight_begin)}</div>
                    <div class="sub-label">Civil Twilight</div>
                </div>
                <div class="sun-time-card sunrise">
                    <div class="icon"><i class="fa-solid fa-sun"></i></div>
                    <div class="label">Sunrise</div>
                    <div class="time">${formatTime(sun.sunrise)}</div>
                    <div class="sub-label">Golden Hour Start</div>
                </div>
                <div class="sun-time-card noon">
                    <div class="icon"><i class="fa-solid fa-sun"></i></div>
                    <div class="label">Solar Noon</div>
                    <div class="time">${formatTime(sun.solar_noon)}</div>
                    <div class="sub-label">Sun at Highest</div>
                </div>
                <div class="sun-time-card sunset">
                    <div class="icon"><i class="fa-solid fa-sun"></i></div>
                    <div class="label">Sunset</div>
                    <div class="time">${formatTime(sun.sunset)}</div>
                    <div class="sub-label">Golden Hour End</div>
                </div>
                <div class="sun-time-card dusk">
                    <div class="icon"><i class="fa-solid fa-moon"></i></div>
                    <div class="label">Dusk</div>
                    <div class="time">${formatTime(sun.civil_twilight_end)}</div>
                    <div class="sub-label">Civil Twilight</div>
                </div>
                <div class="sun-time-card daylight">
                    <div class="icon"><i class="fa-solid fa-hourglass-half"></i></div>
                    <div class="label">Day Length</div>
                    <div class="time">${dayLengthStr}</div>
                    <div class="sub-label">Total Daylight</div>
                </div>
            </div>
        </div>

        <div class="day-length-card">
            <h3><i class="fa-solid fa-chart-pie"></i> Daylight Distribution</h3>
            <div class="day-progress">
                <div class="day-progress-bar">
                    <div class="day-progress-fill" style="width: ${dayPercentage}%"></div>
                </div>
            </div>
            <div class="day-length-stats">
                <div class="day-stat">
                    <div class="value">${dayLengthStr}</div>
                    <div class="label">Daylight</div>
                </div>
                <div class="day-stat">
                    <div class="value">${dayPercentage}%</div>
                    <div class="label">of 24 Hours</div>
                </div>
                <div class="day-stat">
                    <div class="value">${darkStr}</div>
                    <div class="label">Darkness</div>
                </div>
            </div>
        </div>
    `;
}

// Functions Used To Setup Weather

function formatDate(dateStr, options = {}) {
    return new Date(dateStr).toLocaleDateString('en-US', options);
}

function formatTime(dateStr) {
    return new Date(dateStr).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
    });
}

function getWeatherText(code) {
    const map = {
        0: "Clear sky",
        1: "Mainly clear",
        2: "Partly cloudy",
        3: "Overcast",
        61: "Rain",
        80: "Rain showers"
    };
    return map[code] || "Unknown";
}

function getWeatherIcon(code, isNight) {
    switch (code) {
        case 0: return isNight ? "fa-moon" : "fa-sun"; // Clear sky
        case 1: return isNight ? "fa-cloud-moon" : "fa-cloud-sun"; // Mainly clear
        case 2: return "fa-cloud"; // Partly cloudy
        case 3: return "fa-cloud"; // Overcast
        case 45: return "fa-smog"; // Fog
        case 48: return "fa-smog"; // Depositing rime fog
        case 51: return "fa-cloud-rain"; // Drizzle: light
        case 53: return "fa-cloud-rain"; // Drizzle: moderate
        case 55: return "fa-cloud-rain"; // Drizzle: dense
        case 56: return "fa-cloud-rain"; // Freezing Drizzle: light
        case 57: return "fa-cloud-rain"; // Freezing Drizzle: dense
        case 61: return "fa-cloud-showers-heavy"; // Rain: slight
        case 63: return "fa-cloud-showers-heavy"; // Rain: moderate
        case 65: return "fa-cloud-showers-heavy"; // Rain: heavy
        case 66: return "fa-cloud-showers-heavy"; // Freezing Rain: light
        case 67: return "fa-cloud-showers-heavy"; // Freezing Rain: heavy
        case 71: return "fa-snowflake"; // Snow: slight
        case 73: return "fa-snowflake"; // Snow: moderate
        case 75: return "fa-snowflake"; // Snow: heavy
        case 77: return "fa-snowflake"; // Snow grains
        case 80: return "fa-cloud-showers-heavy"; // Rain showers: slight
        case 81: return "fa-cloud-showers-heavy"; // Rain showers: moderate
        case 82: return "fa-cloud-showers-heavy"; // Rain showers: violent
        case 85: return "fa-snowflake"; // Snow showers slight
        case 86: return "fa-snowflake"; // Snow showers heavy
        case 95: return "fa-bolt"; // Thunderstorm: slight or moderate
        case 96: return "fa-bolt"; // Thunderstorm with slight hail
        case 99: return "fa-bolt"; // Thunderstorm with heavy hail
        default: return "fa-sun"; // fallback
    }
}

function isNightTime(timeStr, sunrise, sunset) {
    const t = new Date(timeStr);
    return t < new Date(sunrise) || t > new Date(sunset);
}

// Function To Render Weather 

function renderWeather() {
    const weather = selectedCountryWeather;

const current = weather.current;
const units = weather.current_units;
const daily = weather.daily;
const hourly = weather.hourly;

// Use today's sunrise/sunset
const sunriseToday = daily.sunrise[0];
const sunsetToday = daily.sunset[0];

// Location and date
const location = weather.timezone.replace("_", " ");
const dateLabel = new Date(current.time).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
});

// Current weather icon
const currentIcon = getWeatherIcon(
    current.weather_code,
    isNightTime(current.time, sunriseToday, sunsetToday)
);

// -------- HOURLY FORECAST --------

// Find the index of the next hour
const nowIndex = hourly.time.findIndex(t => new Date(t) >= new Date());

const hourlyItems = hourly.time
    .slice(nowIndex, nowIndex + 24)
    .map((time, i) => {
        const night = isNightTime(time, sunriseToday, sunsetToday);
        const icon = getWeatherIcon(hourly.weather_code[nowIndex + i], night);

        // Format time
        const timeLabel = i === 0 
            ? "Now" 
            : new Date(time).toLocaleTimeString("en-US", { hour: "numeric", hour12: true });

        const precip = hourly.precipitation_probability[nowIndex + i];
        const precipHTML = precip > 0 ? `<span>${precip}%</span>` : "";

        return `
            <div class="hourly-item ${i === 0 ? "now" : ""}">
                <span class="hourly-time">${timeLabel}</span>
                <i class="fa-solid ${icon}"></i>
                <span class="hourly-temp">${Math.round(hourly.temperature_2m[nowIndex + i])}°</span>
                ${precipHTML}
            </div>
        `;
    }).join("");

// -------- 7-DAY FORECAST --------
const forecastItems = daily.time.map((date, i) => {
    const icon = getWeatherIcon(daily.weather_code[i]); // ignore night/day for simplicity
    return `
        <div class="forecast-day ${i === 0 ? "today" : ""}">
            <div class="forecast-day-name">
                <span class="day-label">${i === 0 ? "Today" : new Date(date).toLocaleDateString("en-US", { weekday: "short" })}</span>
                <span class="day-date">${new Date(date).toLocaleDateString("en-US", { day: "numeric", month: "short" })}</span>
            </div>
            <div class="forecast-icon"><i class="fa-solid ${icon} fa-lg"></i></div>
            <div class="forecast-temps">
                <span class="temp-max">${Math.round(daily.temperature_2m_max[i])}°</span>
                <span class="temp-min">${Math.round(daily.temperature_2m_min[i])}°</span>
            </div>
            <div class="forecast-precip">
                <i class="fa-solid fa-droplet"></i>
                <span>${daily.precipitation_probability_max[i]}%</span>
            </div>
        </div>
    `;
}).join("");

weatherContainer.innerHTML = `
    <div class="weather-hero-card weather-sunny">
        <div class="weather-location">
            <i class="fa-solid fa-location-dot"></i>
            <span>${location}</span>
            <span class="weather-time">${dateLabel}</span>
        </div>

        <div class="weather-hero-main">
            <div class="weather-hero-left">
                <div class="weather-hero-icon">
                    <i class="fa-solid ${currentIcon} fa-2x"></i>
                </div>
                <div class="weather-hero-temp">
                    <span class="temp-value">${Math.round(current.temperature_2m)}</span>
                    <span class="temp-unit">${units.temperature_2m}</span>
                </div>
            </div>

            <div class="weather-hero-right">
                <div class="weather-condition">${getWeatherText(current.weather_code)}</div>
                <div class="weather-feels">
                    Feels like ${Math.round(current.apparent_temperature)}${units.apparent_temperature}
                </div>
                <div class="weather-high-low">
                    <span class="high"><i class="fa-solid fa-arrow-up"></i> ${Math.round(daily.temperature_2m_max[0])}°</span>
                    <span class="low"><i class="fa-solid fa-arrow-down"></i> ${Math.round(daily.temperature_2m_min[0])}°</span>
                </div>
            </div>
        </div>
    </div>

    <div class="weather-details-grid">
    <div class="weather-detail-card">
        <div class="detail-icon humidity"><i class="fa-solid fa-droplet"></i></div>
        <div class="detail-info">
            <span class="detail-label">Humidity</span>
            <span class="detail-value">${current.relative_humidity_2m}${units.relative_humidity_2m}</span>
        </div>
    </div>

    <div class="weather-detail-card">
        <div class="detail-icon wind"><i class="fa-solid fa-wind"></i></div>
        <div class="detail-info">
            <span class="detail-label">Wind</span>
            <span class="detail-value">${Math.round(current.wind_speed_10m)} ${units.wind_speed_10m}</span>
        </div>
    </div>

    <div class="weather-detail-card">
        <div class="detail-icon uv"><i class="fa-solid fa-sun"></i></div>
        <div class="detail-info">
            <span class="detail-label">UV Index</span>
            <span class="detail-value">${Math.round(current.uv_index)}</span>  
        </div>
    </div>

    <div class="weather-detail-card">
        <div class="detail-icon precip"><i class="fa-solid fa-cloud-rain"></i></div>
        <div class="detail-info">
            <span class="detail-label">Precipitation</span>
            <span class="detail-value">
                ${daily.precipitation_sum ? Math.round(daily.precipitation_sum[0]) + " %" : "0 %"}
            </span>
        </div>
    </div>
</div>

    <div class="weather-section">
        <h3 class="weather-section-title"><i class="fa-solid fa-clock"></i> Hourly Forecast</h3>
        <div class="hourly-scroll">${hourlyItems}</div>
    </div>

    <div class="weather-section">
        <h3 class="weather-section-title"><i class="fa-solid fa-calendar-week"></i> 7-Day Forecast</h3>
        <div class="forecast-list">${forecastItems}</div>
    </div>
`;
}

// Function To Render Events

function renderEvents() {
    const eventsData = selectedCountryEvents;
    eventsContainer.innerHTML = "";

    const events = eventsData?._embedded?.events || [];

    if (events.length === 0) {
        eventsContainer.innerHTML = `
            <div class="empty-container">
                <div class="empty-icon">
                    <i class="fa-solid fa-ticket"></i>
                </div>
                <h2>No Events Found</h2>
                <p>No events found for this location</p>
            </div>
        `;
        return;
    }

    events.forEach(event => {
        const image =
            event.images?.[0]?.url ||
            "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=200&fit=crop";

        const category =
            event.classifications?.[0]?.segment?.name || "Event";

        const date = event.dates?.start?.localDate
            ? new Date(event.dates.start.localDate).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric"
              })
            : "TBA";

        const time = event.dates?.start?.localTime
            ? event.dates.start.localTime.slice(0, 5)
            : "";

        const venue =
            event._embedded?.venues?.[0]?.name || "Unknown venue";

        const city =
            event._embedded?.venues?.[0]?.city?.name || "";

        const url = event.url || "#";

        eventsContainer.innerHTML += `
            <div class="event-card">
                <div class="event-card-image">
                    <img src="${image}" alt="${event.name}">
                    <span class="event-card-category">${category}</span>
                    <button 
                        class="event-card-save"
                        data-id="${event.id}"
                        data-name="${event.name}"
                        data-date="${date}"
                        data-time="${time}"
                        data-venue="${venue}"
                        data-city="${city}"
                    >
                        <i class="fa-regular fa-heart"></i>
                    </button>
                </div>

                <div class="event-card-body">
                    <h3>${event.name}</h3>
                    <div class="event-card-info">
                        <div>
                            <i class="fa-regular fa-calendar"></i>
                            ${date}${time ? ` at ${time}` : ""}
                        </div>
                        <div>
                            <i class="fa-solid fa-location-dot"></i>
                            ${venue}${city ? `, ${city}` : ""}
                        </div>
                    </div>
                </div>
            </div>
        `;
    });

}

eventsContainer.addEventListener("click", (e) => {
    const btn = e.target.closest(".event-card-save");
    if (!btn) return;

    const eventData = {
        id: btn.dataset.id,
        name: btn.dataset.name,
        date: btn.dataset.date,
        time: btn.dataset.time,
        venue: btn.dataset.venue,
        city: btn.dataset.city
    };

    // Prevent duplicates
    const exists = addedEvents.some(ev => ev.id === eventData.id);
    if (exists) {duplicateConfirmation()};
    if (exists) return;

    addedEvents.push(eventData);
    savedConfirmation();
    insertAddedPlans();
    saveEventsToLocalStorage();
});

selectedCountryValue.addEventListener("click", () => {

    if(countryValue == ""){
        Swal.fire({
  position: "center",
  icon: "warning",
  title: "Please select a country first",
  showConfirmButton: false,
  timer: 1250
});
    }

    updateDashboard();
    renderHolidays();
    renderLongWeekends();
    renderSunTimes();
    renderBadges();
    renderWeather();
    renderEvents();

    Swal.fire({
  position: "center",
  icon: "success",
  title: `Exploring ${countryName} , ${countryCapital}`,
  showConfirmButton: false,
  timer: 1250
});

});

// Function To Initialize The Containers

function initContainers() {

    selectedCountryDashboard.innerHTML = `
    
        <div class="empty-container">
            <div class="empty-icon">
                <i class="fa-solid fa-globe"></i>
            </div>
            <p>Select a country to view detailed information</p>
        </div>

    `

    holidaysContainer.innerHTML = `
    
        <div class="empty-container">
            <div class="empty-icon">
                <i class="fa-solid fa-calendar-xmark"></i>
            </div>
            <h2>No Country Selected</h2>
            <p>Select a country from the dashboard to explore public holidays</p>
            <a href="" class="btn-empty"><span><i class="fa-solid fa-globe"></i></span>Go to Dashboard</a>
        </div>
    
    `

    eventsContainer.innerHTML = `

    <div class="empty-container">
            <div class="empty-icon">
                <i class="fa-solid fa-ticket"></i>
            </div>
            <h2>No City Selected</h2>
            <p>Select a country and city from the dashboard to discover events</p>
            <a href="" class="btn-empty"><span><i class="fa-solid fa-globe"></i></span>Go to Dashboard</a>
        </div>
    
    `

    weatherContainer.innerHTML = `
    
        <div class="empty-container">
            <div class="empty-icon">
                <i class="fa-solid fa-circle-exclamation"></i>
            </div>
            <h2>No City Selected</h2>
            <p>Select a country and city from the dashboard to see the weather forecast</p>
            <a href="" class="btn-empty"><span><i class="fa-solid fa-globe"></i></span>Go to Dashboard</a>
        </div>
    
    `

    weekendsContainer.innerHTML = `
    
        <div class="empty-container">
            <div class="empty-icon">
                <i class="fa-solid fa-umbrella-beach"></i>
            </div>
            <h2>No Country Selected</h2>
            <p>Select a country from the dashboard to discover long weekend opportunities</p>
            <a href="" class="btn-empty"><span><i class="fa-solid fa-globe"></i></span>Go to Dashboard</a>
        </div>
    
    `

    sunTimesContainer.innerHTML = `
    
        <div class="empty-container">
            <div class="empty-icon">
                <i class="fa-solid fa-sun"></i>
            </div>
            <h2>No City Selected</h2>
            <p>Select a country and city from the dashboard to see sunrise and sunset times</p>
            <a href="" class="btn-empty"><span><i class="fa-solid fa-globe"></i></span>Go to Dashboard</a>
        </div>

    `

    myPlansContainer.innerHTML = `
    
        <div class="empty-container">
            <div class="empty-icon">
                <i class="fa-solid fa-heart-crack"></i>
            </div>
            <h2>No Saved Plans Yet</h2>
            <p>Start exploring and save holidays, events, or long weekends you like!</p>
            <a href="" class="btn-empty"><i class="fa-solid fa-compass"></i>Start Exploring</a>
        </div>
    
    `

    if (addedHolidays.length > 0 || addedLongWeekends.length > 0 || addedEvents.length > 0) {
        insertAddedPlans(); // This will render saved plans
    }
}

initContainers()

// Function To Initialize Badges

function initBadges() {
    
    selectedHolidayBadge.innerHTML = `
    
    

    `

    selectedWeekendBadge.innerHTML = `
    
        
    
    `
    selectedSunTimesBadge.innerHTML = `

    

    `

    selectedWeatherBadge.innerHTML = `
    
        
    
    `

    selectedEventsBadge.innerHTML = `
    
    
    
    `
}

initBadges();

// Function To Clear Selected Country

function clearData() {
    initContainers();
    initBadges();
    document.getElementById("selected-destination").classList.add("hidden");

    selectBtnInner.innerHTML = "Select Country";
    selectBtnInner.style.color = "#9BA6B8"; // reset color if you changed it

    cityBtnInner.textContent = "Select City";
    cityBtnInner.style.color = "#9BA6B8";

    yearBtnInner.textContent = "2026";

    countryValue = "";
    countryName = "";
    countryFlag = "";
    selectedCountryInfo = null;
    selectedCountryHolidays = null;
    selectedCountryWeekends = null;
    selectedCountryLat = null;
    selectedCountryIng = null;
    selectedCountrySunTimes = null;
    selectedCountryWeather = null;
    selectedCountryEvents = null;
}

clearBtn.addEventListener("click" , ()=>{
    clearData();
});

// Function for Current Time

function renderCurrentTime() {
    // TimeContainer = document.getElementById("dashboard-local-time");

    function updateTime() {
        const now = new Date();

        // Format hours, minutes, seconds
        let hours = now.getHours();
        const minutes = now.getMinutes();
        const seconds = now.getSeconds();

        const ampm = hours >= 12 ? "PM" : "AM";
        hours = hours % 12 || 12; // convert 0 -> 12

        const hh = String(hours).padStart(2, "0");
        const mm = String(minutes).padStart(2, "0");
        const ss = String(seconds).padStart(2, "0");

        // Timezone offset
        const tzOffset = -now.getTimezoneOffset(); // in minutes
        const tzSign = tzOffset >= 0 ? "+" : "-";
        const tzHours = String(Math.floor(Math.abs(tzOffset) / 60)).padStart(2, "0");
        const tzMinutes = String(Math.abs(tzOffset) % 60).padStart(2, "0");

        // Update HTML
        TimeContainer.innerHTML = `
            <div class="local-time-display">
                <i class="fa-solid fa-clock"></i>
                <span class="local-time-value" id="country-local-time">${hh}:${mm}:${ss} ${ampm}</span>
                <span class="local-time-zone">UTC${tzSign}${tzHours}:${tzMinutes}</span>
            </div>
        `;
    }

    updateTime(); // initial render
    setInterval(updateTime, 1000); // update every second
}

renderCurrentTime();

function renderHeaderDateTime() {
    const dateTimeSpan = document.getElementById("current-datetime");
    if (!dateTimeSpan) return; // safety check

    const now = new Date();


    const options = { weekday: 'short', month: 'short', day: 'numeric' };
    const datePart = now.toLocaleDateString('en-US', options); 
    const timePart = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }); 

    dateTimeSpan.textContent = `${datePart}, ${timePart}`;
}

// Update every minute
setInterval(renderHeaderDateTime, 1000); 
renderHeaderDateTime(); 

async function render() {
    const data = await fetchCountries();
    getOptions(data);
}

render();