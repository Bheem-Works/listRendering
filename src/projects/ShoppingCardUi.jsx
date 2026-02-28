import react from "react";

function ShoppingCardUi() {
  const products = [
    {
      id: 1,
      name: "shoes",
      price: 2000,
    },
    {
      id: 2,
      name: "T-shirt",
      price: 400,
    },
    {
      id: 3,
      name: "jacket",
      price: 1500,
    },
    {
      id: 4,
      name: "gun",
      price: 100000,
    },
  ];

  const productList = products.map((product) => {
    return (
      <div key={product.id}>
        <p>Name : {product.name}</p>
        <p>Price : {product.price}</p>
        <button onClick={() => alert(product.name + "Added !")}>
          Add to Cart{" "}
        </button>
      </div>
    );
  });

  const productTotalPrice = products.reduce(
    (acc, products) => acc + products.price,
    0,
  );

  return (
    <div>
      <h2> {productList} </h2>
      <p>Product list Price : {productTotalPrice}</p>
    </div>
  );
}
export default ShoppingCardUi;
