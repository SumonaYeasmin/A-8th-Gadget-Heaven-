import { NavLink } from "react-router-dom";

const Banner = () => {
    return (
        <div>
            <div className="container mx-auto place-items-center bg-[#9538E2] px-1 md:px-16">

                <h2 className=" text-xl md:text-3xl font-semibold text-[#FFFFFF] py-3 text-center">Upgrade Your Tech Accessorize with Gadget Heaven Accessories</h2>
                <p className=" md:text-lg text-[#FFFFFF] pb-3 text-center md:px-10">Explore the latest gadgets that will take your experience to the next level. From smart devices to the coolest accessories, we have it all!

                </p>
                <div className="pb-5">

                    <NavLink to={'/dashboard'}><button className=" bg-slate-200 px-4 py-2  rounded-xl">Shop Now</button></NavLink>
                </div>
            </div>
            <div className="p-5 ">
                {/* <img className="mx-auto p-5 rounded-[32px]" src="https://i.imgur.com/wKamadO.jpeg" alt="" /> */}
            </div>
            {/* bannerImage */}


        </div>

    );
};

export default Banner;