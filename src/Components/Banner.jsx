
const Banner = () => {
    return (
        <div className="">
            <div className="container mx-auto place-items-center bg-[#9538E2]">

                <h2 className=" text-xl md:text-3xl font-semibold text-white py-3 ">Upgrade Your Tech Accessorize with Gadget Heaven Accessories</h2>
                <p className="text-base md:text-lg text-[#FFFFFF] pb-3 ">Explore the latest gadgets that will take your experience to the next level. From smart devices to the coolest accessories, we have it all!

                </p>
                <div className="pb-5">

                    <button className=" bg-slate-200 px-4 py-2  rounded-xl">Shop Now</button>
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