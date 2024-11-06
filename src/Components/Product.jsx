import { Link } from "react-router-dom";


const Product = ({ product }) => {
  // console.log(product)
  const { product_title, price,product_image,product_id } = product
  return (
    <div className=" bg-base-100 shadow-md border-2">
      <figure className=" px-5 pt-5 md:pt-7">
        <img
          src={product_image}
          alt="product.."
          className="rounded-xl md:border w-[250px] h-[200px] md:w-[350px] md:h-[220px] p-4 object-cover mx-auto" />
      </figure>
      <div className="card-body">
        <h2 className="card-title font-bold">{product_title}</h2>

        <p className="font-medium md:text-lg">Price: $ {price} </p>
        <div className="card-actions">
          <Link to={`/product-details/${product_id}`}><button className=" font-semibold text-[#9538E2] bg-white shadow-md px-3 py-2 rounded-2xl border border-[#9538E2]">View Details</button></Link>
        </div>
      </div>
    </div>

  );
};

export default Product;