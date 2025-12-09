const menuItems = [
    {
        name: "Classic Burger",
        price: "$8.99",
        image: "images/thickburger.jpg"
    },
    {
        name: "Margherita Pizza",
        price: "$10.99",
        image: "images/pizza.jpg"
    },
    {
        name: "Chicken Salad",
        price: "$7.49",
        image: "images/grilledchickensalad.jpg"
    },
    {
        name: "Fries",
        price: "$3.99",
        image: "images/homemadefries.jpg"
    }
];

const menuList = document.getElementById('menu-list');
menuItems.forEach(item => {
    const div = document.createElement('div');
    div.className = 'menu-item';
    div.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <h4>${item.name}</h4>
        <p>${item.price}</p>
        <button onclick="alert('Order placed for: ${item.name}!')">Order</button>
    `;
    menuList.appendChild(div);
});