interface Product {
  readonly id: number;   // Поле тільки для читання
  title: string;
  description?: string;  // Необов'язкове поле
}

const product: Product = {
  id: 1,
  title: "Tablet",
  description: "Compact and fast",
};

console.log(`Product: ${JSON.stringify(product)}`);