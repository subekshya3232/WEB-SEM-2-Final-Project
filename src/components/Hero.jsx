export default function Hero(){
  return (
    <header className="hero py-5">
      <div className="container">
        <div className="row align-items-center gy-4">
          <div className="col-lg-6">
            <h1 className="display-5 mb-3">FRESH FLOWERS</h1>
            <p className="lead mb-2">Bringing Nature&apos;s Best to You.</p>
            <p className="text-secondary">
              Welcome to Flower Shop, where beauty blooms forever! 🌸 Fresh, handpicked flowers for every occasion, we bring nature&apos;s charm and timeless elegance to every occasion. Let nature&apos;s beauty brighten your moments!
            </p>
            <a href="#products" className="btn btn-dark rounded-3 px-4 py-2">SHOP NOW</a>
          </div>
          <div className="col-lg-6 text-center">
            <img
              className="img-fluid rounded-3 shadow-sm"
              src="/images/hero.png"
              alt="tulips"
            />
          </div>
        </div>
      </div>
    </header>
  )
}
