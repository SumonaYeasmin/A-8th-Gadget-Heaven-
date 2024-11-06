import { NavLink, useLocation } from "react-router-dom";

const Banner = () => {

    const {pathname} = useLocation();
    console.log(pathname)

    return (
        <div className="px-5 md:px-12">
            <div className={`${pathname === '/' && '-mt-[118px]'} place-items-center bg-[#9538E2] px-1 pt-20 md:pt-24 pb-24 md:pb-56 md:px-16 rounded-2xl`}>
                <h2 className=" text-xl md:text-3xl font-semibold text-[#FFFFFF] py-3 text-center">Upgrade Your Tech Accessorize with Gadget Heaven Accessories</h2>
                <p className=" md:text-lg text-[#FFFFFF] pb-3 text-center md:px-10">Explore the latest gadgets that will take your experience to the next level. From smart devices to the coolest accessories, we have it all!
                </p>
                <div className="lg:pb-8">
                    <NavLink to={'/dashboard'}><button className=" bg-slate-200 px-4 py-2  rounded-xl">Shop Now</button></NavLink>
                </div>
            </div>
            <div className=" p-4 md:p-7 lg:p-5 xl:p-9 -mt-16 md:-mt-48 lg:-mt-56 border-2 border-white bg-white/30 w-[250px] md:w-[500px] lg:w-2/3 mx-auto rounded-2xl">
                <img className="mx-auto rounded-2xl lg:h-[420px] xl:h-[480px] 2xl:h-[550px] w-full" src="https://i.imgur.com/wKamadO.jpeg" alt="" />
            </div>
        </div>
    );
};

export default Banner;