

const DashboardDetails = () => {
    const {cardId} = useParams();
    console.log(cardId);
    const allProduct = useLoaderData();
    console.log(allProduct);
    return (
        <div>
            
        </div>
    );
};

export default DashboardDetails;