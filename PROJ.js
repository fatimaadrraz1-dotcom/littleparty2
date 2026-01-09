
document.addEventListener("DOMContentLoaded", () => {// Attend que tout le HTML soit chargé avant d'exécuter le script
  const imageContainer = document.querySelector(".image-container");

  imageContainer.addEventListener("mouseenter", () => {
    imageContainer.style.transition = "transform 0.3s ease";// Définit la transition CSS pour rendre le mouvement fluide
    imageContainer.style.transform = "translateY(-10px)"; // Remet l'image à sa position initiale
  });

  imageContainer.addEventListener("mouseleave", () => {
    imageContainer.style.transform = "translateY(0)";
  });
});


document.addEventListener("DOMContentLoaded", () => {
  // Effet "About" : image monte un peu
  const aboutImage = document.querySelector(".image-container");
  if (aboutImage) {
    aboutImage.addEventListener("mouseenter", () => {
      aboutImage.style.transition = "transform 0.3s ease";
      aboutImage.style.transform = "translateY(-10px)";
    });
    aboutImage.addEventListener("mouseleave", () => {
      aboutImage.style.transform = "translateY(0)";
    });
  }

  // Effet "Contact" : formulaire et image montent légèrement
  const contactForm = document.querySelector(".contact form");
  const contactImage = document.querySelector(".contact .image img");

  [contactForm, contactImage].forEach(el => {// Applique la même logique aux deux éléments
    if (el) {
      el.style.transition = "transform 0.3s ease";
      el.addEventListener("mouseenter", () => {
        el.style.transform = "translateY(-10px)";
      });
      el.addEventListener("mouseleave", () => {
        el.style.transform = "translateY(0)";
      });
    }
  });
});


document.addEventListener("DOMContentLoaded", () => {
  const sections = ["about", "products", "review", "contact"];

  sections.forEach(id => {/*forEach permet de parcourir chaque ID une par une*/
    const el = document.getElementById(id);
    if (!el) return;/*On vérifie si l’élément existe*/

    el.addEventListener("mouseenter", () => {
      // Monte l'élément
      el.style.transition = "transform 0.2s ease";
      el.style.transform = "translateY(-20px)";

      // Petit rebond vers le bas
      setTimeout(() => {
        el.style.transition = "transform 0.1s ease";
        el.style.transform = "translateY(4px)";
      }, 200);

      // Retour à la position initiale
      setTimeout(() => {
        el.style.transition = "transform 0.2s ease";
        el.style.transform = "translateY(0)";
      }, 300);
    });
  });
});

