function Header() {
  return (
    <header style={{ 
      backgroundColor: '#f39c12', 
      color: 'white', 
      padding: '20px', 
      display: 'flex', 
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <h1>Papelaria Theo & Catha</h1>
      <nav>
        <ul style={{ display: 'flex', listStyle: 'none', gap: '20px' }}>
          <li style={{ cursor: 'pointer' }}>Início</li>
          <li style={{ cursor: 'pointer' }}>Produtos</li>
          <li style={{ cursor: 'pointer' }}>Contato</li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;