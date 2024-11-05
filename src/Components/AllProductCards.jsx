import { useLoaderData, useParams } from "react-router-dom";
import Product from "./Product";
import { useEffect, useState } from "react";


const AllProductCards = () => {
    const [products, setProducts] = useState([]);

    const {category} = useParams();
    // console.log(category);

    const allProducts = useLoaderData();
    // console.log(allProducts);

    useEffect(() => {
        if (category) {
            const filteredByCategory = [...allProducts].filter(product => product.category === category);
            setProducts(filteredByCategory);
            console.log(filteredByCategory)
        }
        else{
            setProducts(allProducts);
        }
    }, [allProducts, category])

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {
                products.map(product => <Product product={product} key={product.product_id}></Product>)
            }
        </div>
    );
};

export default AllProductCards;