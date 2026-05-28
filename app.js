//Elements html parents
const $bookgallery = document.querySelector("#book-gallery");
const $form = document.querySelector("form");
const $booksamount = document.querySelector("#books-amount");

//Variables qui seront utilisées dans plusieurs parties du code
let URL = "http://10.69.4.8:3000/v1";
let APIKEY = "?apiKey=123";
let actualPage = 0;
let numberOfBooks = 0;

//Génère des nouvelles cartes quand la page charge
document.addEventListener("DOMContentLoaded", () => {
	if (actualPage != 2) {
		createBookCard(actualPage + 1);
		actualPage++;
	}
});

//Génère des nouvelles cartes quand on appuie sur le bouton "Load more"
$form.addEventListener("submit", (e) => {
	e.preventDefault();
	if (actualPage != 2) {
		createBookCard(actualPage + 1);
		actualPage++;
	}
});

//Fonction pour générer des cartes, appellée au chargement de la page et avec le bouton "Load more"
async function createBookCard(actualPage) {
	//Va chercher le tableau d'objets correspondants auc livres
	const request = await fetch(
		URL + "/books" + APIKEY + `&page=${actualPage}`,
	);
	const response = await request.json();

	for (let i = 0; i < response.length; i++) {
		//Nombre de livres totaux
		numberOfBooks++;
		$booksamount.textContent = numberOfBooks;

		//Verifie si le livre est en favori ou non
		let isFavorite = "";
		const $cardDiv = document.createElement("div");
		if (response[i].favorite != 0) {
			isFavorite = `<svg width="12" height="11" viewBox="0 0 12 11" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6 8.84053L9.708 11L8.724 6.93L12 4.19158L7.686 3.83263L6 0L4.314 3.83263L0 4.19158L3.27 6.93L2.292 11L6 8.84053Z" fill="#A85D2D"/>
            </svg>
            `;
		}

		//Ajoute la carte dans le html avec les différentes informations. PS: J'ai utilisé un innerHTML pour économiser des lignes de code
		$cardDiv.classList.add("book-card");
		$cardDiv.innerHTML = `<img src="${response[i].cover}" alt="image-cover" />
					<div class="book-card-content">
						<h3>${response[i].name}</h3>
						<h5 class="grey-mall-text">${response[i].author}</h5>
						<div class="productivity-star">
							<h6 class="book-card-chip">${response[i].genre}</h6>
                            ${isFavorite}
						</div>
						<div class="progressbar-div">
							<div class="progressbar-div-row">
								<h5>Progress</h5>
								<h5 class="brown-text">${response[i].progress * 100 + "%"}</h5>
							</div>
							<progress value="${response[i].progress * 100}" max="100"></progress>
						</div>
					</div>`;
		$bookgallery.appendChild($cardDiv);
	}
}
