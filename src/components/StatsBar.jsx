const StatsBar = () => {
  return (
    <section className="stats-strip">
      <div className="container stats-strip-grid">
        <div>
          <div className="strip-num">2018</div>
          <div style={{ textTransform: 'uppercase', letterSpacing: '1px', fontSize: '12px' }}>Founded</div>
        </div>
        <div>
          <div className="strip-num">50+</div>
          <div style={{ textTransform: 'uppercase', letterSpacing: '1px', fontSize: '12px' }}>Clients Served</div>
        </div>
        <div>
          <div className="strip-num">10M+</div>
          <div style={{ textTransform: 'uppercase', letterSpacing: '1px', fontSize: '12px' }}>Ad Spend Managed</div>
        </div>
        <div>
          <div className="strip-num">10+</div>
          <div style={{ textTransform: 'uppercase', letterSpacing: '1px', fontSize: '12px' }}>Industries Covered</div>
        </div>
      </div>
    </section>
  );
};

export default StatsBar;
