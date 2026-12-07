const Navbar=({cart})=>{
    return (
        <>
        <h1>
        Cart<sup>{cart.length}</sup>
        </h1>
        </>
    );
};
export default Navbar;