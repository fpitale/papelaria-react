function CardProduto({ nome, imagem, preco }) {
  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '10px',
      padding: '15px',
      margin: '10px',
      width: '200px',
      textAlign: 'center',
      backgroundColor: '#fff'
    }}>
      <img src={imagem} alt={nome} style={{ width: '100%', borderRadius: '5px' }} />
      <h3>{nome}</h3>
      <p style={{ color: '#27ae60', fontWeight: 'bold' }}>R$ {preco}</p>
      <button style={{ 
        backgroundColor: '#f39c12', 
        color: 'white', 
        border: 'none', 
        padding: '10px', 
        borderRadius: '5px',
        cursor: 'pointer'
      }}>
        Comprar
      </button>
    </div>
  );
}

export default CardProduto;