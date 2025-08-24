import { Link } from 'react-router-dom'

export default function ProductCard({product}){
  return (
    <div className="col">
      <div className="card h-100 product-card">
        <img src={product.image} className="card-img-top" alt={product.title} />
        <div className="card-body">
          <h5 className="card-title mb-1">
            <Link
              to={`/product/${product.id}`}
              state={{ product }}             
              className="product-title-link"
            >
              {product.title}
            </Link>
          </h5>
          <div className="rating mb-2">
            {Array.from({length:5}).map((_,i)=>(
              <i key={i} className={`bi ${i < product.rating ? 'bi-star-fill' : 'bi-star'}`} />
            ))}
          </div>
          <div className="fw-semibold text-secondary">Rs. {product.price}</div>
        </div>
      </div>
    </div>
  )
}