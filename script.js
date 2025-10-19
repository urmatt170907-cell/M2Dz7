const orders = [

    {
        id: 1,
        customer: "Jhon",
        items: [
            {
                name: "Ноутбук",
                price: 50000,
                quantity: 1,
            },
            {
                name: "Мышь",
                price: 1500,
                quantity: 2,
            },
        ],
    },
    {
        id: 2,
        customer: "Alan",
        items: [
            {
                name: "Телефон",
                price: 30000,
                quantity: 1,
            },
            {
                name: "Чехол",
                price: 1000,
                quantity: 3,
            },
        ],
    },
    {
        id: 3,
        customer: "Jane",
        items: [
            {
                name: "Клавиатура",
                price: 2500,
                quantity: 1,
            },
            {
                name: "Монитор",
                price: 12000,
                quantity: 1,
            },
        ],
    },
];

(function() {
    if (window.__ordersAnalyzed__) return;
    window.__ordersAnalyzed__ = true;

    let totalIncome = 0;
    let maxOrderValue = 0;
    let topCustomer = "";

    for (let order of orders) {
        let orderTotal = 0;

        for (let item of order.items) {
            orderTotal += item.price * item.quantity;
        }

        console.log(`Сумма заказа клиента ${order.customer}: ${orderTotal} руб.`);

        totalIncome += orderTotal;

        if (orderTotal > maxOrderValue) {
            maxOrderValue = orderTotal;
            topCustomer = order.customer;
        }
    }

    console.log(`\nОбщий доход магазина: ${totalIncome} руб.`);
    console.log(`Клиент с самым дорогим заказом: ${topCustomer} (${maxOrderValue} руб.)`);
})();
