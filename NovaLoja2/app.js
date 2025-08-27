document.addEventListener('DOMContentLoaded', () => {
   
    const products = [
        { id: 1, name: 'Shampoo', price: 20.00 },
        { id: 2, name: 'Calça Lilás', price: 80.00 },
        { id: 3, name: 'Meia Violeta', price: 15.00 },
        { id: 4, name: 'Bolsa Lilas miniatura', price: 45.00 }
    ];

  
    if (document.getElementById('products')) {
        const productsContainer = document.getElementById('products');
        
        products.forEach(product => {
            const productDiv = document.createElement('div');
            productDiv.className = 'product-item';
            productDiv.innerHTML = `
                <span>${product.name} - R$ ${product.price.toFixed(2)}</span>
                <button data-id="${product.id}">Adicionar</button>
            `;
            productsContainer.appendChild(productDiv);
        });

        productsContainer.addEventListener('click', (event) => {
            if (event.target.tagName === 'BUTTON') {
                const productId = parseInt(event.target.dataset.id);
                const productToAdd = products.find(p => p.id === productId);

                let cart = JSON.parse(localStorage.getItem('cart')) || [];
                const existingItem = cart.find(item => item.id === productId);

                if (existingItem) {
                    existingItem.quantity++;
                } else {
                    cart.push({ ...productToAdd, quantity: 1 });
                }

                localStorage.setItem('cart', JSON.stringify(cart));
                alert(`${productToAdd.name} adicionado ao carrinho!`);
            }
        });
    }


    if (document.getElementById('cart')) {
        const cartList = document.getElementById('cart-list');
        const cartTotal = document.getElementById('cart-total');


        const cart = JSON.parse(localStorage.getItem('cart')) || [];

        function renderCart() {
            cartList.innerHTML = '';
            let total = 0;

            if (cart.length === 0) {
                cartList.innerHTML = '<p>Seu carrinho está vazio.</p>';
                cartTotal.textContent = '0.00';
                return;
            }

            cart.forEach(item => {
                const li = document.createElement('li');
                li.textContent = `${item.name} x${item.quantity} - R$ ${(item.price * item.quantity).toFixed(2)}`;
                cartList.appendChild(li);
                total += item.price * item.quantity;
            });

            cartTotal.textContent = total.toFixed(2);
        }

        renderCart();
    }
});