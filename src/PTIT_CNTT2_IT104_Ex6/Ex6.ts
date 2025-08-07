type Product = {
    id: string;
    name: string;
    price: number;
    
    category: {
        id: string;
        name: string;
    }

    discount?: number; 

};

const listProducts: Product[] = [
    {
        id: "P001",
        name: "Laptop",
        price: 15000000,
        category: {
            id: "C001",
            name: "Electronics"
        },
        discount: 60000
    },
    {
        id: "P002",
        name: "Smartphone",
        price: 8000000,
        category: {
            id: "C001",
            name: "Electronics"
        }
    },
    {
        id: "P003",
        name: "Book",
        price: 200000,
        category: {
            id: "C002",
            name: "Books"
        },
        discount: 20000
    }
];

function getFinalPrice(product: Product): number {
  if (product.discount) {
    return product.price - product.discount;
  }
  return product.price;
}

function printProductInfo(product: Product): void {
  console.log(`Tên: ${product.name}`);
  console.log(`Giá gốc: ${product.price.toLocaleString()} VND`);
  if (product.discount) {
    console.log(
      `Giá sau giảm: ${getFinalPrice(product).toLocaleString()} VND`
    );
  }
  console.log(`Danh mục: ${product.category.name}`);
}


listProducts.forEach(product => {
    printProductInfo(product);
    console.log("-----------------------------");
});