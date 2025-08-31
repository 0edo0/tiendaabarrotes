document.addEventListener('DOMContentLoaded', () => {
    // Array para almacenar los productos (los mismos que antes)
    let products = [
        { id: 1, name: 'Limón', unit: '1 kg', price: 6, notes: '-' },
        { id: 2, name: 'Cebolla', unit: '1 kg', price: 2.5, notes: '-' },
        { id: 3, name: 'Tomate', unit: '2 kg', price: 2, notes: '-' },
        { id: 4, name: 'Arvejita', unit: '1 kg', price: 6, notes: 'Probablemente "alverjita" o guisantes verdes' },
        { id: 5, name: 'Habas verdes', unit: '1 kg', price: 3, notes: 'Indicado como "+ kg", asumido 1 kg' },
        { id: 6, name: 'Beterraga', unit: '1 kg', price: 4, notes: '-' },
        { id: 7, name: 'Espinaca', unit: 'Ramo', price: null, notes: 'Indicado como "a ramo", sin precio especificado' },
        { id: 8, name: 'Lechuga crespa', unit: 'Cada uno', price: 1, notes: '1 sol cada uno' },
        { id: 9, name: 'Ají limo', unit: '7 unidades', price: 1, notes: '7 por 1 sol' },
        { id: 10, name: 'Ají amarillo', unit: '1 kg', price: 7, notes: 'Nota: "3x1 sol" (posible promoción o paquete)' },
        { id: 11, name: 'Camote', unit: '1 kg', price: 3, notes: '-' },
        { id: 12, name: 'Vainita', unit: '1 kg', price: 7, notes: '-' },
        { id: 13, name: 'Sal', unit: '-', price: 2.5, notes: 'Parte de "Sal y Azúcar"; posible por unidad o kg' },
        { id: 14, name: 'Azúcar (Bresani blanco)', unit: 'Cada uno', price: 2.5, notes: 'Indicado como "le cada 1"; posible por bolsa o unidad' },
        { id: 15, name: 'Kion', unit: '1 kg', price: 8, notes: 'Jengibre' },
        { id: 16, name: 'Repollo', unit: 'Completo', price: 4, notes: 'Repollo entero' },
        { id: 17, name: 'Manzana', unit: '1 kg', price: 6, notes: '-' },
        { id: 18, name: 'Maíz morado', unit: '1 kg', price: 6, notes: 'Listado junto a manzana, pero separado para claridad' },
        { id: 19, name: 'Pimienton', unit: 'Cada uno', price: 1, notes: 'Limones grandes; pequeños a 0.50 soles ,8.00 por 1 kg' },
        { id: 20, name: 'Maracuyá', unit: '600 g', price: null, notes: 'Sin precio; posible cantidad deseada' },
        { id: 21, name: 'Pepino de ensalada', unit: 'Cada uno', price: 0.5, notes: '-' },
        { id: 22, name: 'Lechuga carola', unit: 'Cada uno', price: 1.5, notes: 'Posible "lechuga criolla" o variedad similar' },
        { id: 23, name: 'Zapallo crespa', unit: '1 kg', price: 3, notes: 'Variedad "crespa"' },
        { id: 24, name: 'Zapallo Laseo', unit: '1 kg', price: 2.5, notes: 'Posible "apio loose" (suelto); interpretación de handwriting' },
        { id: 25, name: 'Zanahoria', unit: '1 kg', price: 2, notes: '-' },
        { id: 26, name: 'Apio', unit: 'Cada uno', price: 1, notes: 'Posible atado o unidad' },
        { id: 27, name: 'Agua', unit: 'Cada uno', price: 3.5, notes: '-' },
        { id: 28, name: 'Papa Blanca', unit: '1 kg', price: 2, notes: 'Arroba: 18:00' },
        { id: 29, name: 'Papa Canchan segundo', unit: '1 kg', price: 1.5, notes: 'Arroba: 14.00 (precio mayorista)' },
        { id: 30, name: 'Papa Canchan primera', unit: '1 kg', price: 2, notes: 'Arroba: 18.00 (precio mayorista)' },
        { id: 31, name: 'Papa Serrana', unit: '1 kg', price: 2, notes: 'Arroba: 18:00 (precio mayorista)' },
        { id: 32, name: 'Papa Compis', unit: '1 kg', price: 2, notes: 'Arroba: 18:00' },
        { id: 33, name: 'Papa Madtillo', unit: '1 kg', price: 2.5, notes: 'Arroba: 22:00; variedad "mat 1/2" como "Matilde"' },
        { id: 34, name: 'Avena', unit: 'Cada uno', price: 0.5, notes: 'Posible bolsa o unidad' },
        { id: 35, name: 'Moraya', unit: '1 kg', price: 3, notes: 'Posible "moraya" (maíz o papa liofilizada)' },
        { id: 36, name: 'Ajo', unit: '1 kg', price: 12, notes: 'Dos por 1 sol' },
        { id: 37, name: 'Gaseosa Inka Kola', unit: '-', price: 10, notes: 'Grande de dos litros' },
        { id: 38, name: 'Gaseosa KR', unit: '1.5 l', price: 8.5, notes: 'Interpretación de "1kr"' },
        { id: 39, name: 'Agua Saborizantes', unit: '1 unidad', price: 1.5, notes: 'Unidad' },
        { id: 40, name: 'Huevo', unit: 'Cada uno', price: 0.5, notes: '-' },
        { id: 41, name: 'Sello de oro', unit: 'Unidad', price: 2.5, notes: '-' }
    ];

    const productList = document.getElementById('productList');
    const productTableBody = document.querySelector('#productTable tbody');
    const productModal = document.getElementById('productModal');
    const closeButton = document.querySelector('.close-button');
    const addProductBtn = document.getElementById('addProductBtn');
    const productForm = document.getElementById('productForm');
    const productIdInput = document.getElementById('productId');
    const productNameInput = document.getElementById('productName');
    const productUnitInput = document.getElementById('productUnit');
    const productPriceInput = document.getElementById('productPrice');
    const productNotesInput = document.getElementById('productNotes');
    const saveProductBtn = document.getElementById('saveProductBtn');
    const cancelEditBtn = document.getElementById('cancelEditBtn');
    const searchInput = document.getElementById('searchInput');
    const searchButton = document.getElementById('searchButton');
    const searchResultsDropdown = document.getElementById('searchResults');

    // --- Funciones de Renderizado ---

    // Función para renderizar la lista de productos (resultados de búsqueda)
    function renderProductCards(productsToRender) {
        productList.innerHTML = '';
        if (productsToRender.length === 0) {
            productList.innerHTML = '<p>No hay productos que coincidan con la búsqueda.</p>';
            return;
        }
        productsToRender.forEach(product => {
            const productCard = document.createElement('div');
            productCard.classList.add('product-card');
            productCard.innerHTML = `
                <h3>${product.name}</h3>
                <p><strong>Unidad:</strong> ${product.unit}</p>
                <p><strong>Precio:</strong> ${product.price !== null ? `S/. ${product.price.toFixed(2)}` : 'N/A'}</p>
                <p><strong>Notas:</strong> ${product.notes}</p>
                <div class="actions">
                    <button class="edit-btn" data-id="${product.id}">Editar</button>
                    <button class="delete-btn" data-id="${product.id}">Eliminar</button>
                </div>
            `;
            productList.appendChild(productCard);
        });
    }

    // Función para renderizar la tabla general de productos
    function renderProductTable() {
        productTableBody.innerHTML = '';
        if (products.length === 0) {
            productTableBody.innerHTML = '<tr><td colspan="5">No hay productos en la lista.</td></tr>';
            return;
        }
        products.forEach(product => {
            const row = productTableBody.insertRow();
            row.innerHTML = `
                <td>${product.name}</td>
                <td>${product.unit}</td>
                <td>${product.price !== null ? `S/. ${product.price.toFixed(2)}` : 'N/A'}</td>
                <td>${product.notes}</td>
                <td class="actions">
                    <button class="edit-btn" data-id="${product.id}">Editar</button>
                    <button class="delete-btn" data-id="${product.id}">Eliminar</button>
                </td>
            `;
        });
    }

    // --- Funciones del Modal ---

    function openModal() {
        productModal.style.display = 'block';
    }

    function closeModal() {
        productModal.style.display = 'none';
        productForm.reset();
        productIdInput.value = '';
        saveProductBtn.textContent = 'Agregar Producto';
        cancelEditBtn.style.display = 'none';
    }

    // Cierra el modal al hacer clic en la 'x'
    closeButton.addEventListener('click', closeModal);

    // Cierra el modal al hacer clic fuera del contenido
    window.addEventListener('click', (event) => {
        if (event.target === productModal) {
            closeModal();
        }
    });

    // Abre el modal para agregar un nuevo producto
    addProductBtn.addEventListener('click', () => {
        productForm.reset();
        productIdInput.value = '';
        saveProductBtn.textContent = 'Agregar Producto';
        cancelEditBtn.style.display = 'none';
        openModal();
    });

    // --- CRUD (Crear, Actualizar) ---

    productForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const id = productIdInput.value ? parseInt(productIdInput.value) : null;
        const name = productNameInput.value.trim();
        const unit = productUnitInput.value.trim();
        const price = productPriceInput.value ? parseFloat(productPriceInput.value) : null;
        const notes = productNotesInput.value.trim();

        if (!name || !unit) {
            alert('El nombre y la unidad del producto son obligatorios.');
            return;
        }

        if (id) {
            // Editar producto existente
            const productIndex = products.findIndex(p => p.id === id);
            if (productIndex !== -1) {
                products[productIndex] = { ...products[productIndex], name, unit, price, notes };
            }
        } else {
            // Agregar nuevo producto
            const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
            products.push({ id: newId, name, unit, price, notes });
        }

        closeModal();
        renderProductCards(products); // Renderiza todos los productos después de la adición/edición
        renderProductTable();
    });

    // Cancelar edición en el modal
    cancelEditBtn.addEventListener('click', closeModal);


    // --- Delegación de Eventos (Editar y Eliminar) ---

    // Para los botones en las tarjetas de búsqueda
    productList.addEventListener('click', (e) => {
        if (e.target.classList.contains('edit-btn')) {
            const idToEdit = parseInt(e.target.dataset.id);
            editProduct(idToEdit);
        } else if (e.target.classList.contains('delete-btn')) {
            const idToDelete = parseInt(e.target.dataset.id);
            deleteProduct(idToDelete);
        }
    });

    // Para los botones en la tabla general
    productTableBody.addEventListener('click', (e) => {
        if (e.target.classList.contains('edit-btn')) {
            const idToEdit = parseInt(e.target.dataset.id);
            editProduct(idToEdit);
        } else if (e.target.classList.contains('delete-btn')) {
            const idToDelete = parseInt(e.target.dataset.id);
            deleteProduct(idToDelete);
        }
    });

    function editProduct(idToEdit) {
        const productToEdit = products.find(p => p.id === idToEdit);
        if (productToEdit) {
            productIdInput.value = productToEdit.id;
            productNameInput.value = productToEdit.name;
            productUnitInput.value = productToEdit.unit;
            productPriceInput.value = productToEdit.price !== null ? productToEdit.price : '';
            productNotesInput.value = productToEdit.notes;

            saveProductBtn.textContent = 'Guardar Cambios';
            cancelEditBtn.style.display = 'inline-block';
            openModal();
        }
    }

    function deleteProduct(idToDelete) {
        if (confirm('¿Estás seguro de que quieres eliminar este producto?')) {
            products = products.filter(p => p.id !== idToDelete);
            renderProductCards(products); // Vuelve a renderizar todos los productos en tarjetas
            renderProductTable();
        }
    }

    // --- Búsqueda y Sugerencias ---

    searchInput.addEventListener('input', () => {
        const searchTerm = searchInput.value.toLowerCase().trim();
        searchResultsDropdown.innerHTML = '';

        if (searchTerm.length > 0) {
            const suggestions = products.filter(product =>
                product.name.toLowerCase().includes(searchTerm)
            ).slice(0, 5); // Limita a 5 sugerencias

            if (suggestions.length > 0) {
                suggestions.forEach(product => {
                    const div = document.createElement('div');
                    div.textContent = product.name;
                    div.addEventListener('click', () => {
                        searchInput.value = product.name;
                        searchResultsDropdown.style.display = 'none';
                        searchButton.click(); // Simula clic en buscar
                    });
                    searchResultsDropdown.appendChild(div);
                });
                searchResultsDropdown.style.display = 'block';
            } else {
                searchResultsDropdown.style.display = 'none';
            }
        } else {
            searchResultsDropdown.style.display = 'none';
            renderProductCards([]); // Limpiar tarjetas si no hay búsqueda
        }
    });

    // Ocultar sugerencias al hacer clic fuera del input/dropdown
    document.addEventListener('click', (e) => {
        if (!searchInput.contains(e.target) && !searchResultsDropdown.contains(e.target)) {
            searchResultsDropdown.style.display = 'none';
        }
    });


    searchButton.addEventListener('click', () => {
        const searchTerm = searchInput.value.toLowerCase().trim();
        const filteredProducts = products.filter(product =>
            product.name.toLowerCase().includes(searchTerm) ||
            product.notes.toLowerCase().includes(searchTerm)
        );
        renderProductCards(filteredProducts);
        searchResultsDropdown.style.display = 'none'; // Ocultar sugerencias después de buscar
    });

    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') {
            searchButton.click();
        }
    });

    // --- Inicialización ---

    // Cargar todos los productos en la tabla al inicio
    renderProductTable();
    // Inicialmente no mostrar ninguna tarjeta de búsqueda, solo la tabla
    renderProductCards([]); // Opcional: podrías mostrar todos los productos aquí si quieres por defecto
});