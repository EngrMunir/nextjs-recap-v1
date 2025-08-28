
const ProductDetails = async({params, searchParams}: {params: Promise<{productId: string}>}) => {
    const { productId } = await params;
    console.log(await searchParams)
    console.log("Hello form product page")
    return (
        <div>
            <h1>Product details {productId}</h1>
        </div>
    );
};

export default ProductDetails;