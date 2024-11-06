import { NavLink } from "react-router-dom";


const Categories = ({ categories }) => {
    // console.log(categories);
    return (
        <div className="p-3 md:p-2 lg:p-5 bg-white border rounded-xl">
            <NavLink to='/' className={({ isActive }) => `${isActive ? 'bg-primary text-white' : ''} block bg-gray-100 mb-2 text-center py-2 rounded-full font-medium lg:text-lg text-gray-600`}>All Products</NavLink>
            {
                categories.map(category =>
                    <NavLink to={`/${category.category}`} key={category.product_id} className={({ isActive }) => `${isActive ? 'bg-primary text-white' : ''} block bg-gray-100 mb-2 text-center py-2 rounded-full font-medium md:text-[15px] lg:text-lg  text-gray-600`}>{category.category}</NavLink>
                )
            }
        </div>
    );
};

export default Categories;