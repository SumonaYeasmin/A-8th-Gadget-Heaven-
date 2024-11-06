import { Link, NavLink } from "react-router-dom";
import { LuShoppingCart } from "react-icons/lu";
import { useCart } from "../Context/Context";


const NavBar = () => {

    const { cartCount, wishlistCount } = useCart()
    const links = <>
        <NavLink className={({isActive}) => `${isActive ? 'text-pink-800 rounded-lg font-medium  border border-pink-800 ' : ''} px-4 py-1`} to='/'>Home</NavLink>
        <NavLink className={({isActive}) => `${isActive ? 'text-pink-800 rounded-lg font-medium border border-pink-800' : ''} px-4 py-1`} to='/statistics'>Statistics</NavLink>
        <NavLink className={({isActive}) => `${isActive ? 'text-pink-800 rounded-lg font-medium border border-pink-800' : ''} px-4 py-1`} to='/dashboard'>Dashboard</NavLink>
        <NavLink className={({isActive}) => `${isActive ? 'text-pink-800 rounded-lg font-medium  border border-pink-800 ' : ''} px-4 py-1`} to='/purchaseHistory'>PurchesHistory</NavLink>
    </>
    return (
        <div className="">
            <div className="navbar pr-6 md:px-14  container mx-auto">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor">
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4 6h16M4 12h8m-8 6h16" />
                            </svg>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow ">
                            {/* <Link to='/'>Home</Link>
                            <Link to='/statistics'>Statistics</Link>
                            <Link to='/dashboard'>Dashboard</Link> */}
                            {
                                links
                            }
                        </ul>
                    </div>
                    <a className="font-bold md:text-xl xl:text-2xl text-black">Gadget Heaven</a>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1 gap-5 lg:gap-1 xl:gap-5 text-base md:text-lg text-black ">
                        {/* <Link to='/'>Home</Link>
                        <Link to='/statistics'>Statistics</Link>
                        <Link to='/dashboard'>Dashboard</Link> */}
                        {
                            links
                        }
                    </ul>
                </div>
                <div className="navbar-end gap-4">

                    <div className="relative bg-gray-200 text-black w-10 h-10 flex justify-center items-center rounded-full">
                        <LuShoppingCart />
                        <span className="bg-gray-400 rounded-full px-1 absolute -top-1 -right-1 text-sm">{cartCount}</span>
                    </div>
                    <div className="bg-gray-200 relative text-black w-10 h-10 flex justify-center items-center rounded-full">
                        <i className="fa-regular fa-heart"></i>
                        <span className="bg-gray-400 rounded-full px-1 absolute -top-1 -right-1 text-sm">{wishlistCount}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NavBar;