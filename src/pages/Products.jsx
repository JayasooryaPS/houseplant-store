import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice.js';
import { Link } from 'react-router-dom';

const plantData = [
  { id: 1, name: "Aloe Vera", category: "Succulent", price: 150, thumbnail: "https://via.placeholder.com/100" },
  { id: 2, name: "Snake Plant", category: "Succulent", price: 200, thumbnail: "https://via.placeholder.com/100" },
  { id: 3, name: "Monstera", category: "Tropical", price: 400, thumbnail: "https://via.placeholder.com/100" },
  { id: 4, name: "Peace Lily", category: "Tropical", price: 350, thumbnail: "https://via.placeholder.com/100" },
  { id: 5, name: "Air Plant", category: "Air Plants", price: 100, thumbnail: "https://via.placeholder.com/100" },
  { id: 6, name: "Tillandsia", category: "Air Plants", price: 120, thumbnail: "https://via.placeholder.com/100" },
];

export default function Products() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Our Plants</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        {plantData.map(plant => {
          const inCart = cartItems.some(i => i.id === plant.id);
          return (
            <div key={plant.id} style={{ border: '1px solid #ccc', padding: '10px', width: '150px' }}>
              <img src={plant.thumbnail} alt={plant.name} />
              <h4>{plant.name}</h4>
              <p>₹{plant.price}</p>
              <button disabled={inCart} onClick={() => dispatch(addToCart(plant))}>
                {inCart ? "Added" : "Add to Cart"}
              </button>
            </div>
          );
        })}
      </div>
      <Link to="/cart"><button style={{ marginTop: '20px' }}>Go to Cart</button></Link>
    </div>
  );
}
