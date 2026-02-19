

// Charger le panier depuis localStorage
let panier = JSON.parse(localStorage.getItem("panier")) || [];

// Afficher le panier au chargement
afficherPanier();

function ajouterAuPanier(nom, prix) {
    panier.push({ nom: nom, prix: prix });

    localStorage.setItem("panier", JSON.stringify(panier));

    afficherPanier();

    alert(nom + " ajouté au panier !");
}

function afficherPanier() {
    let liste = document.getElementById("panier");
    let totalElement = document.getElementById("total");

    liste.innerHTML = "";
    let total = 0;

    panier.forEach(function (item, index) {

        total += item.prix;

        let li = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between align-items-center";

        li.innerHTML = `
            ${item.nom} - ${item.prix} FCFA
            <button class="btn btn-danger btn-sm"
                onclick="supprimerProduit(${index})">
                X
            </button>
        `;

        liste.appendChild(li);
    });

    totalElement.textContent = total + " FCFA";
}

function supprimerProduit(index) {
    panier.splice(index, 1);
    localStorage.setItem("panier", JSON.stringify(panier));
    afficherPanier();
}

function validerCommande() {

    if (panier.length === 0) {
        alert("Votre panier est vide !");
        return;
    }

    let total = 0;
    let message = "🛒 *Nouvelle commande* %0A%0A";

    panier.forEach(function (item) {
        message += "• " + item.nom + " - " + item.prix + " FCFA %0A";
        total += item.prix;
    });

    message += "%0A💰 Total : " + total + " FCFA";

    let numero = "221782453513"; // ⚠️ Ton numéro sans +

    let url = "https://wa.me/" + numero + "?text=" + message;

    window.open(url, "_blank");

    // Vider panier après validation
    panier = [];
    localStorage.removeItem("panier");
    afficherPanier();
}


