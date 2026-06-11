// 1. Komponen Item dengan pengecekan operator &&
function Item({ name, importance }) {
  return (
    <li className="item">
      {name} 
      {importance > 0 && <i> (Importance: {importance})</i>}
    </li>
  );
}

// 2. Komponen utama dengan data importance yang baru
export default function App() {
  return (
    <section style={{ padding: '20px', color: 'white' }}>
      <h1>Sally Ride's Packing List</h1>
      <ul style={{ textAlign: 'left', listStylePosition: 'inside' }}>
        <Item 
          importance={9} 
          name="Space suit" 
        />
        <Item 
          importance={0} 
          name="Helmet with a golden leaf" 
        />
        <Item 
          importance={6} 
          name="Photo of Tam" 
        />
      </ul>
    </section>
  );
}