import Navbar from '../components/navbar.jsx';
import Searchbar from '../components/searchbar.jsx';

const About = () => {
    return (
        <div>
            <Navbar />
            <Searchbar />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <h1 className="text-3xl font-bold text-gray-900 mb-6">About ShopMate</h1>
                <p className="text-lg text-gray-700 mb-4">
                    Welcome to ShopMate, your go-to destination for curated quality and conscious craftsmanship in modern e-commerce. Our mission is to redefine the online shopping experience by offering products that are not only stylish but also ethically sourced and sustainably produced.
                </p>
                <p className="text-lg text-gray-700 mb-4">
                    At ShopMate, we believe in the power of thoughtful design and the importance of supporting artisans and small businesses. Each item in our collection is carefully selected to ensure it meets our high standards for quality, functionality, and aesthetic appeal.
                </p>
                <p className="text-lg text-gray-700 mb-4">
                    We are committed to transparency and integrity in all aspects of our business. From the materials we use to the way we interact with our customers, we strive to create a shopping experience that is both enjoyable and responsible.
                </p>
                <p className="text-lg text-gray-700">
                    Thank you for choosing ShopMate. We hope you enjoy exploring our collection and discovering pieces that resonate with your personal style and values.
                </p>
            </div>
        </div>
    );
}

export default About;