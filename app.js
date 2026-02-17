// Récupérer l'URL et extraire le paramètre "course"
const params = new URLSearchParams(window.location.search);
const course = params.get('course');

const courseTitle = document.getElementById('course-title');
const courseList = document.getElementById('course-list');

// Afficher le titre en fonction du choix
if (course === 'medecine') {
    courseTitle.textContent = 'Cours de Médecine Générale';
    courseList.innerHTML = `
        <div class="cours-item">
            <h3>Introduction à la Médecine</h3>
            <p>Description du cours...</p>
        </div>
        <div class="cours-item">
            <h3>Anatomie et Physiologie</h3>
            <p>Description du cours...</p>
        </div>
    `;
} else if (course === 'concours') {
    courseTitle.textContent = 'Préparation au Concours de Résidanat';
    courseList.innerHTML = `
        <div class="cours-item">
            <h3>Stratégies de Réussite</h3>
            <p>Description du cours...</p>
        </div>
        <div class="cours-item">
            <h3>Révision des Cours Pratiques</h3>
            <p>Description du cours...</p>
        </div>
    `;
} else {
    courseTitle.textContent = 'Choisissez un cours';
    courseList.innerHTML = '<p>Veuillez choisir un cours depuis la page d\'accueil.</p>';
}

