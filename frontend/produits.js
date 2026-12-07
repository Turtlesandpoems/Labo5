
const API_URL = "http://localhost:3000/api";


function afficherZone(idZone) {
    const zones = ["zoneNouveauProduit", "zoneModificationProduit", "zoneSuppressionProduit", "zoneListeProduit"];
    for (const z of zones) {
        document.getElementById(z).style.display = (z === idZone) ? "block" : "none";
    }
}

function creerProduit()     { afficherZone("zoneNouveauProduit"); }
function modifierProduit()  { afficherZone("zoneModificationProduit"); }
function supprimerProduit() { afficherZone("zoneSuppressionProduit"); }

function champ(id) { return document.getElementById(id); }

// Lit le message d'erreur envoyé par le serveur ({ error: "..." }) et le lance comme erreur
async function lancerErreurServeur(response, messageParDefaut) {
    let message = messageParDefaut;
    try {
        const json = await response.json();
        if (json.error) message = json.error;
    } catch (e) { }
    throw new Error(message);
}


function viderChamps(lettre) {
    for (const nom of ["Description", "Image", "Prix", "Detail"]) {
        champ("txt" + nom + lettre).value = "";
    }
}


function listerProduit() {
    afficherZone("zoneListeProduit");

    const corpsTableau = champ("idCorpsTableau");
    corpsTableau.innerHTML = ""; 

    fetch(URL_API + "/getProducts")
        .then(response => {
            if (!response.ok) throw new Error("Erreur réseau");
            return response.json(); // Transforme la réponse en objet JSON
        })
        .then(data => {
            data.forEach(produit => {
                const ligne = document.createElement("tr");
                ligne.innerHTML = `
                    <td>${produit.id}</td>
                    <td>${produit.description}</td>
                    <td><img src="images/${produit.image}" alt="${produit.description}" /></td>
                    <td>${produit.prix}</td>
                    <td>${produit.details}</td>
                `;
                corpsTableau.appendChild(ligne);
            });
        })
        .catch(error => {
            alert("Erreur lors de la récupération : " + error.message);
        });
}


function enregistrer() {
    const description = champ("txtDescriptionN").value.trim();
    const image = champ("txtImageN").value.trim();
    const prix = parseFloat(champ("txtPrixN").value);
    const details = champ("txtDetailN").value.trim();

    if (description === "")        { alert("Entrez une description"); return; }
    if (isNaN(prix) || prix < 0)   { alert("Prix invalide"); return; }

    const nouveauProduit = { description, image, prix, details };

    fetch(URL_API + "/createProduct", {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify(nouveauProduit) // Objet JS -> chaîne JSON
    })
        .then(response => {
            if (!response.ok) return lancerErreurServeur(response, "Impossible d'ajouter le produit");
            return response.text(); // Le serveur répond "Produit ajouté"
        })
        .then(result => {
            alert(result);
            viderChamps("N");
        })
        .catch(error => {
            alert("Erreur : " + error.message);
        });
}


function rechercher(lettre) {
    const id = champ("txtId" + lettre).value.trim();
    if (id === "") { alert("Entrez l'ID du produit"); return; }

    fetch(URL_API + "/getProduct/" + encodeURIComponent(id))
        .then(response => {
            if (!response.ok) throw new Error("Erreur lors de la recherche");
            return response.json(); // { message, data }
        })
        .then(reponse => {
            const produit = reponse.data;
            if (!produit.id) {                 
                viderChamps(lettre);
                alert(reponse.message);        
                return;
            }
            champ("txtDescription" + lettre).value = produit.description;
            champ("txtImage" + lettre).value = produit.image;
            champ("txtPrix" + lettre).value = produit.prix;
            champ("txtDetail" + lettre).value = produit.details;
        })
        .catch(error => {
            alert("Erreur : " + error.message);
        });
}

function rechercherModification() { rechercher("M"); }
function rechercherSuppression()  { rechercher("S"); }


function modifier() {
    const id = champ("txtIdM").value.trim();
    if (champ("txtDescriptionM").value === "") { alert("Recherchez d'abord le produit"); return; }

    const produit = {
        description: champ("txtDescriptionM").value.trim(),
        image:       champ("txtImageM").value.trim(),
        prix:        parseFloat(champ("txtPrixM").value),
        details:     champ("txtDetailM").value.trim()
    };
    if (isNaN(produit.prix) || produit.prix < 0) { alert("Prix invalide"); return; }

    fetch(URL_API + "/updateProduct/" + encodeURIComponent(id), {
        method: "PUT",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify(produit)
    })
        .then(response => {
            if (!response.ok) return lancerErreurServeur(response, "Impossible de modifier le produit");
            return response.text(); // "Produit modifié"
        })
        .then(result => {
            alert(result);
        })
        .catch(error => {
            alert("Erreur : " + error.message);
        });
}


function supprimer() {
    const id = champ("txtIdS").value.trim();
    if (champ("txtDescriptionS").value === "") { alert("Recherchez d'abord le produit"); return; }
    if (!confirm("Voulez-vous vraiment supprimer le produit " + id + " ?")) return;

    fetch(URL_API + "/deleteProduct/" + encodeURIComponent(id), { method: "DELETE" })
        .then(response => {
            if (!response.ok) throw new Error("Impossible de supprimer le produit");
            return response.text(); // "Produit supprimé"
        })
        .then(result => {
            alert(result);
            champ("txtIdS").value = "";
            viderChamps("S");
        })
        .catch(error => {
            alert("Erreur : " + error.message);
        });
}
