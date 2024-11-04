

const Product = ({ product }) => {
  // console.log(product)
  const { product_title, price } = product
  return (
    <div className="card bg-base-100 shadow-xl">
      <figure className="px-10 pt-10">
        <img
          src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
          alt="Shoes"
          className="rounded-xl" />
      </figure>
      <div className="card-body ">
        <h2 className="card-title">{product_title}</h2>
        <p>Price: {price} </p>
        <div className="card-actions">
          <button className="bg-[#9538E2] px-3 py-2 rounded-2xl">View Details</button>
        </div>
      </div>
    </div>

  );
};

export default Product;