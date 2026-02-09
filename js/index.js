const showCard = document.getElementById('showCard');
const cardList = document.getElementById('cardList');

showCard.addEventListener('click', fetchProduct);

function fetchProduct() {
    fetch('https://dummyjson.com/carts')
        .then(res => res.json())
        .then(data => {
            cardList.innerHTML = '';

            data.carts.forEach(cart => {
                const cardDiv = document.createElement('div');
                cardDiv.className = 'card';

                cardDiv.innerHTML = `<h2>Cart ID: ${cart.id}</h2>`;

                cart.products.forEach(product => {
                    const prodDiv = document.createElement('div');
                    prodDiv.className = 'product';

                    prodDiv.innerHTML = `
                        <h3>${product.title}</h3>
                        <p>Quantity: ${product.quantity}</p>
                        <p>Price: $${product.price}</p>
                    `;

                    cardDiv.appendChild(prodDiv);
                });

                cardList.appendChild(cardDiv);
            });
        })
        .catch(err => console.log('Error fetching carts:', err));
}
