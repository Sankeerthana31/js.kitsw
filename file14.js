//create an object to store order details
const order={
    orderID:"o1",
    customerName:"John",
    ProductName:"Laptop",
    price:45000
};
// console.log(order.customerName);
// order.status="pending"
// console.log(order)
//...(spread operator)
const newOrder={...order,status1:"pending"}
console.log(newOrder)