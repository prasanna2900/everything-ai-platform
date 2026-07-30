// DOM Methods

// document.getElementById("mainheading")
// document.getElementByClassName("heading");
// document.querySelector("#mainheading");
// document.querySelector(".heading");
// document.querySelector("h1");
// document.querySelectorAll(".heading")


// let name = document.getElementById("miniheading");
// name.innerHTML="changed title";
// name.style.color="navy blue"; 
// console.log(name);

const searchInput = document.getElementById("search");
const searchButton = document.getElementById("box");
const container = document.querySelector(".prasu1");

function renderCards(items) {
    // Clear container first
    container.innerHTML = "";
    
    if (items.length === 0) {
        container.innerHTML = `
            <div class="no-results">
                <p class="no-results-text">No AI tools matched your search.</p>
                <button id="reset-search-btn" class="reset-btn">Reset Search</button>
            </div>
        `;
        document.getElementById("reset-search-btn").addEventListener("click", () => {
            searchInput.value = "";
            renderCards(ais);
        });
        return;
    }
    
    for (const ai of items) {
        const card = document.createElement("div");
        card.className = "prasu2";
        card.innerHTML = `
            <div class="card-header">
                <a href="details.html?id=${ai.name}" class="card-logo-wrapper">
                    <img src="${ai.image}" alt="${ai.displayName} Logo" class="card-logo-img">
                </a>
                <div class="card-title-container">
                    <span class="card-developer-badge">${ai.developer}</span>
                    <h3 class="card-title">
                        <a href="details.html?id=${ai.name}" class="card-title-link">${ai.displayName}</a>
                    </h3>
                </div>
            </div>
            <div class="card-body">
                <p class="card-description">${ai.description}</p>
            </div>
            <a href="details.html?id=${ai.name}" class="learn-more-btn">
                <span>Learn More</span>
                <svg class="arrow-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
            </a>
        `;
        container.appendChild(card);
    }
}

function handleSearch() {
    const query = searchInput.value.toLowerCase().trim();
    const filtered = ais.filter(ai => {
        return (
            ai.displayName.toLowerCase().includes(query) ||
            ai.description.toLowerCase().includes(query) ||
            ai.name.toLowerCase().includes(query)
        );
    });
    renderCards(filtered);
}

// Event Listeners
searchInput.addEventListener("input", handleSearch);
searchButton.addEventListener("click", handleSearch);

// Initial Render
renderCards(ais);

//  let container=document.getElementsByClassName("content");

 //Detail page ------content-----




 






