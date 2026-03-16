import "../styles.css";

function ProductCard({ product, addToCart }) {
  return (
    <div className="card">
      <img src={product.image} width="120" height="120" />
      <h4>{product.title.substring(0, 20)}</h4>
      <p>₹ {product.price}</p>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
}

export default ProductCard;