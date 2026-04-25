import Header from './components/Header';
import Banner from './components/Banner';
import CardProduto from './components/CardProduto';
import Footer from './components/Footer';

// IMPORTAÇÕES AJUSTADAS COM AS EXTENSÕES CORRETAS (.jpeg e .png)
import imgBloco from './assets/bloco.jpeg';
import imgBorracha from './assets/borracha.jpeg';
import imgCaderno from './assets/caderno.png'; // Único que é PNG
import imgCaneta from './assets/caneta.jpeg';
import imgGrampeador from './assets/grampeador.jpeg';
import imgRegua from './assets/regua.jpeg';

function App() {
  const produtos = [
    { id: 1, nome: "Borracha Escolar", preco: "2,50", img: imgBorracha },
    { id: 2, nome: "Régua 30cm", preco: "4,90", img: imgRegua },
    { id: 3, nome: "Caneta Azul", preco: "1,50", img: imgCaneta },
    { id: 4, nome: "Caderno Univ. Preto", preco: "22,00", img: imgCaderno },
    { id: 5, nome: "Grampeador Metal", preco: "18,90", img: imgGrampeador },
    { id: 6, nome: "Bloco de Notas", preco: "12,00", img: imgBloco }
  ];

  return (
    <div className="App">
      <Header />
      <Banner />
      
      <main style={{ 
        display: 'flex', 
        flexWrap: 'wrap', 
        justifyContent: 'center', 
        gap: '25px', 
        padding: '40px 20px',
        backgroundColor: '#f9f9f9' 
      }}>
        {produtos.map((p) => (
          <CardProduto 
            key={p.id} 
            nome={p.nome} 
            preco={p.preco} 
            imagem={p.img} 
          />
        ))}
      </main>

      <Footer />
    </div>
  );
}

export default App;