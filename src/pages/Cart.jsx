
const Cart = () => {
    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-2xl font-bold mb-4">Shopping Cart</h1>
            <p>Your cart is currently empty.</p>
        </div>
    );
}

window.addEventListener('DOMContentLoaded', () => {
    const cartContainer = document.querySelector('.container');
    if (cartContainer) {
        cartContainer.innerHTML = `
            <h1 class="text-2xl font-bold mb-4">Shopping Cart</h1>
            <p>Your cart is currently empty.</p>
        `;
    }
});

export default Cart;