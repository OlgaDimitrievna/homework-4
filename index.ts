type DeliveryMethod = "pickup" | "courier";

interface Order {
  productName: string;
  unitPrice: number;
  quantity: number;
  deliveryMethod: DeliveryMethod;
  urgent: boolean;
}

function calculateOrder(order: Order) {
  const subtotal = order.unitPrice * order.quantity;
  const deliveryCost = order.deliveryMethod === "courier" ? 300 : 0;
  const urgencyFee = order.urgent ? 500 : 0;
  const total = subtotal + deliveryCost + urgencyFee;

  return {
    subtotal,
    deliveryCost,
    urgencyFee,
    total,
  };
}

function printOrder(order: Order): void {
  const { subtotal, deliveryCost, urgencyFee, total } = calculateOrder(order);

  console.log(
    `${order.productName} | подытог: ${subtotal} | доставка: ${deliveryCost} | срочность: ${urgencyFee} | итого: ${total}`
  );
}

const orders: Order[] = [
  {
    productName: "Набор стикеров",
    unitPrice: 250,
    quantity: 4,
    deliveryMethod: "pickup",
    urgent: false,
  },
  {
    productName: "Футболка",
    unitPrice: 1200,
    quantity: 2,
    deliveryMethod: "courier",
    urgent: true,
  },
];