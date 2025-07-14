import './Home.css';
import Footer from '../Components/Footer';
import Navbar from '../Components/Navbar';
function Home() {

    const Products = [
        {
            name: "Syltherine",
            description: "Asdasdasdas",
            price: "Rs 2500/",
            src: "./image 1.png"
        },
        {
            name: "Syltherine",
            description: "Asdasdasdas",
            price: "Rs 2500/",
            src: "./image 1.png"
        },
        {
            name: "Syltherine",
            description: "Asdasdasdas",
            price: "Rs 2500/",
            src: "./image 1.png"
        },
        {
            name: "Leviosa",
            description: "Asdasdasdas",
            price: "Rs 2500/",
            src: "./image 9.png"
        },
        {
            name: "Lolito",
            description: "Asdasdasdas",
            price: "Rs 7000/",
            src: "./images.png"
        },
        {
            name: "Respira",
            description: "Asdasdasdas",
            price: "Rs 500/",
            src: "./images1.png"
        },
        {
            name: "Grifo",
            description: "Asdasdasdas",
            price: "Rs 1500/",
            src: "./images2.png"
        },
        {
            name: "Muggo",
            description: "Asdasdasdas",
            price: "Rs 150/",
            src: "./image 6.png"
        },
        {
            name: "Pingky",
            description: "Asdasdasdasdasdasdas dasdasd asd as d asd as d asd as d sa dsa d as ds adas",
            price: "Rs 7000/",
            src: "./image 7.png"
        },
        {
            name: "Potty",
            description: "Asdasdasdas",
            price: "Rs 500/",
            src: "./image 8.png"
        }
    ]
    return (
        <>
        < Navbar />
            <div className="wrapper">
                <div className="bg">
                    <div className="card-id mx-4">
                        <div class="cards-set">
                            <div class="card-body w-[470px]" >
                                <p>New Arrival</p>
                                <h1 class="card-title text-ls ml-[7px]  ">Discover Our New Collection</h1>
                                <p class="card-text ml-[7px] ">With supporting text below as a natural lead-in to additional content.</p>
                                <a href="" class="btn btn-primary">Buy Now</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="text">
                <h2>Browse The Range</h2>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                <div className="pic-heading">
                    <div className="pic">
                        <img src="image 106.png" alt="" />
                        <p>Dining</p>
                    </div>
                    <div className="pic">
                        <img src="image-living room.png" alt="" />
                        <p>Living</p>
                    </div>
                    <div className="pic">
                        <img src="Mask Group.png" alt="" />
                        <p>Bedroom</p>
                    </div>
                </div>
            </div>
            <div className="products">
                <h2>
                    Our Products
                </h2>
                <div className="information-card rounded-2 ">
                    {Products.map((item, index) => {
                        return (
                            <div className="data-card m-20 bg-sky-200">
                                <img className='' src={item.src} alt="" />
                                <h3 className='ml-3'>{item.name}</h3>
                                <p className='ml-3'>{item.description}</p>
                                <h5 className='text-yellow-500'>{item.price}</h5>
                            </div>
                        )
                    })}
                </div>
                <div className="show-btn">
                    <button>Show More</button>
                </div>
                <div className="discription">
                    <div className="dis-data">
                        <h5>50+ Beautiful rooms inspiration</h5>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae quos exercitationem tenetur optio eveniet cumque voluptate?</p>
                        <div className="explore">
                            <button>Explore More</button>
                        </div>
                    </div>
                    <div className="image1">
                        <img src="./image10.png" alt="" />
                    </div>
                    <div className="images-slider">
                        <div className="slides">

                            <div class="mySlides fade">
                                <img src="./image11.png" />
                            </div>

                            <div class="mySlides fade">
                                <img src="./image12.png" alt='' />
                            </div>

                            <div class="mySlides fade">
                                <img src="./image13.png" alt='' />
                            </div>      
                        </div>
                    </div>
                </div>
                <div className="contain-image">
                    <img src="contain-image.png" alt="" />
                </div>
                <div className="seprate"></div>
                < Footer />
            </div>


        </>
    );
}

export default Home;