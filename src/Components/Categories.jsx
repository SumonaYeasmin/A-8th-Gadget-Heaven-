import { NavLink } from "react-router-dom";


const Categories = ({categories}) => {
    // console.log(categories);
    return (
        <div className="p-3 md:p-2 lg:p-5 bg-white border rounded-xl">
            <NavLink to='/'><button className="md:text-lg text-base font-medium rounded-2xl block px-4 bg-slate-200 mb-3 w-full py-2">All Products</button></NavLink>
            {
                // eslint-disable-next-line react/prop-types
                categories.map(category => 
                    <NavLink to={`/${category.category}`} key={category.category_id}><button className="md:text-lg font-medium rounded-2xl block px-4 bg-slate-200 mb-3 w-full py-2">{category.category}</button></NavLink>
                )
            }
        </div>
    );
};

export default Categories;