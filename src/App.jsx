import { useState, useMemo } from 'react';

function ProductList() {
  const [products, setProducts] = useState([
    { id: 1, name: 'Товар ', price: 500 },
  ]);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const addProduct = () => {
    setProducts([...products, { id: Date.now(), name, price: Number(price) }]);
    setName('');
    setPrice('');
  };

  const Products = useMemo(
    () => products.filter(p => p.price > 500),
    [products]
  );

  return (
    <div>
      <input placeholder="Название" value={name} onChange={(e) => setName(e.target.value)}/>
      <input placeholder="Цена" type="number" value={price} onChange={(e) => setPrice(e.target.value)}/>
      <button onClick={addProduct}>Добавить</button>
      <h3>Товары дороже 500:</h3>
      <ul>
        {Products.map(p => (
          <li key={p.id}>{p.name}—{p.price}</li>
        ))}
      </ul>
    </div>
  );
}

export default ProductList;