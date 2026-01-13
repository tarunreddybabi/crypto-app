const Page = async () => {
  return (
    <main className="main-container">
      <section className="home-grid">
        <div className="home-grid__left">
          <h1 className="text-2xl font-bold">Welcome to CoinPulse</h1>
        </div>
        <div className="home-grid__right">
          <p>Market Overview</p>
        </div>
      </section>

      <section className="w-full mt-7 space-y-4"></section>
    </main>
  );
};

export default Page;
