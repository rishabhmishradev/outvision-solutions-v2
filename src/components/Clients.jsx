const Clients = () => {
  const gridItems = [
    // Row 1
    { type: 'header', content: 'Few of our Happy Customers!!', bg: '#000', color: '#fff' },
    { type: 'logo', content: 'Godrej Interio', bg: '#fff', color: '#000' },
    { type: 'image', src: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { type: 'image', src: 'https://images.unsplash.com/photo-1556761175-5973dc0f32b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    // Row 2
    { type: 'logo', content: 'RKDF University', bg: '#fff', color: '#dc2626' },
    { type: 'image', src: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { type: 'image', src: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { type: 'image', src: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    // Row 3
    { type: 'image', src: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { type: 'image', src: 'https://images.unsplash.com/photo-1533750516457-a7f992034fec?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { type: 'image', src: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { type: 'header', content: 'And Many Many More.....', bg: '#000', color: '#fff' },
  ];

  return (
    <section id="clients" style={{ padding: 0, backgroundColor: '#000' }}>
      <div className="portfolio-grid">
        {gridItems.map((item, index) => (
          <div 
            key={index} 
            className={`portfolio-item ${item.type}`}
            style={{
              backgroundColor: item.bg || 'transparent',
              color: item.color || 'inherit'
            }}
          >
            {item.type === 'header' && <h2 style={{ color: item.color, margin: 0, padding: '20px', fontSize: '32px', textAlign: 'center', lineHeight: '1.2' }}>{item.content}</h2>}
            {item.type === 'logo' && <h3 style={{ color: item.color, margin: 0, fontSize: '24px', fontWeight: 'bold' }}>{item.content}</h3>}
            {item.type === 'image' && <img src={item.src} alt="Portfolio Work" />}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Clients;
