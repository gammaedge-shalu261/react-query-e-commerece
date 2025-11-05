export const addToCartApi = async (product) => {
    const existingCart = JSON.parse(localStorage.getItem("cart")) || [];

    // Check if item already exists
    const existingItem = existingCart.find((item) => item.id === product.id);

    let updatedCart;

    if (existingItem) {
        updatedCart = existingCart.map((item) =>
            item.id === product.id
                ? { ...item, qty: (item.qty ?? 1) + 1 }
                : item
        );
    } else {
        // first time add → ensure qty = 1
        updatedCart = [...existingCart, { ...product, qty: 1 }];
    }

    localStorage.setItem("cart", JSON.stringify(updatedCart));
    return updatedCart;
};

export const getCartAPI = async () => {
    await new Promise(res => setTimeout(res, 300)); // fake loading feel
    return JSON.parse(localStorage.getItem("cart")) || [];
};


export const updateCartQtyAPI = async (id, type) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const updated = cart.map(item => {
        if (item.id === id) {
            console.log(item.qnt);

            return {
                ...item,
                qty: type === "inc" ? item.qty + 1 : Math.max(item.qty - 1, 1)
            };
        }
        return item;
    });

    localStorage.setItem("cart", JSON.stringify(updated));
    return updated;
};

export const removeFromCartAPI = async (id) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const updated = cart.filter(item => item.id !== id);
    localStorage.setItem("cart", JSON.stringify(updated));
    return updated;
};
