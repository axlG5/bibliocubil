async function cargarLibros() {
    // cargar datos
    const response = await fetch('./books.json');
    const data = await response.json();

    const mainContainer = document.getElementById('main-container');
    const space = document.getElementById('space-templeate');

    for (const categoria in data) {

        // Crea el espacio para la categoria
        const clone = space.content.cloneNode(true);
        clone.querySelector('.category').textContent = categoria;
        clone.querySelector('.iframe-body').id = `book-container-${categoria}`;
        mainContainer.appendChild(clone);

        // Crea el contenedor de libros
        const bookContainer = document.getElementById(`book-container-${categoria}`);
        const template = document.getElementById('book-template');

        data[categoria].forEach(book => {
            const clone = template.content.cloneNode(true);
            clone.querySelector('.book-title').textContent = book.titulo;
            clone.querySelector('.book-author').textContent = book.autor;
            clone.querySelector('.book-desc').textContent = book.descripcion;
            clone.querySelector('.book-cover').src = book.src;

            bookContainer.appendChild(clone);
        });

    }

    // Start animations if the function is available
    if (window.initAnimations) {
        window.initAnimations();
    }

}

cargarLibros();