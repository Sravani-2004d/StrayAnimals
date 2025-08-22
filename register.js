document.getElementById('registrationForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const animalName = document.getElementById('animalName').value;
    const animalType = document.getElementById('animalType').value;
    const animalColor = document.getElementById('animalColor').value;
    const animalLocation = document.getElementById('animalLocation').value;
    const additionalInfo = document.getElementById('additionalInfo').value;
    const animalImage = document.getElementById('animalImage').files[0];

    const reader = new FileReader();

    reader.onload = function(e) {
        const petData = {
            name: animalName,
            type: animalType,
            color: animalColor,
            location: animalLocation,
            description: additionalInfo,
            image: e.target.result // Image file converted to Base64
        };

        // Save the data to localStorage
        let pets = JSON.parse(localStorage.getItem('pets')) || [];
        pets.push(petData);
        localStorage.setItem('pets', JSON.stringify(pets));

        // Redirect to the main website
        window.location.href = 'index.html';
    };

    reader.readAsDataURL(animalImage);
});
