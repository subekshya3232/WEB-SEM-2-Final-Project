export default function Footer(){
  return (
    <footer className="footer pt-5 pb-4 mt-4">
      <div className="container">
        <div className="row g-4">
          <div className="col-12">
            <hr className="mb-4" />
          </div>
          <div className="col-md-3">
            <h5 className="mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="#"><i className="bi bi-house-door me-2"></i>Home</a></li>
              <li><a href="#products"><i className="bi bi-gift me-2"></i>Products</a></li>
            </ul>
          </div>
          <div className="col-md-3">
            <h5 className="mb-3">Social Media</h5>
            <ul className="list-unstyled">
              <li><a href="https://www.instagram.com" target="blank"><i className="bi bi-instagram me-2"></i>Instagram</a></li>
              <li><a href="https://www.facebook.com" target="blank"><i className="bi bi-facebook me-2"></i>Facebook</a></li>
              <li><a href="https://www.tiktok.com" target="blank"><i className="bi bi-tiktok me-2"></i>TikTok</a></li>
            </ul>
          </div>
          <div className="col-md-3">
            <h5 className="mb-3">Locations</h5>
            <ul className="list-unstyled">
              <li>Nepal <i className="bi bi-geo-alt ms-1"></i></li>
              <li>India <i className="bi bi-geo-alt ms-1"></i></li>
              <li>USA <i className="bi bi-geo-alt ms-1"></i></li>
              <li>Australia <i className="bi bi-geo-alt ms-1"></i></li>
            </ul>
          </div>
          <div className="col-md-3">
            <h5 className="mb-3">Contact Us</h5>
            <ul className="list-unstyled">
              <li><i className="bi bi-envelope-paper me-2"></i>Mail (flowershop@gmail.com)</li>
              <li><i className="bi bi-telephone me-2"></i>Call Us (01-4417571)</li>
            </ul>
            <div className="d-flex align-items-center gap-2 mt-3">
              <small className="text-secondary">Designed by Subekshya</small>
            </div>
          </div>
        </div>
        <div className="pt-4 small text-secondary">©2025 The flower shop</div>
      </div>
    </footer>
  )
}
