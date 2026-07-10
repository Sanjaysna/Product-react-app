import React from 'react'
import Navbar from './Navbar'

const ViewProducts = () => {
    return (
        <div>

            <Navbar />

            <div className="container">
                <div className="row">

                    {[
                        {
                            code: "P001",
                            name: "Wireless Headphones",
                            price: "₹2,499",
                            image: "https://picsum.photos/300/250?random=1"
                        },
                        {
                            code: "P002",
                            name: "Smart Watch",
                            price: "₹3,999",
                            image: "https://picsum.photos/300/250?random=2"
                        },
                        {
                            code: "P003",
                            name: "Bluetooth Speaker",
                            price: "₹1,799",
                            image: "https://picsum.photos/300/250?random=3"
                        },
                        {
                            code: "P004",
                            name: "Gaming Mouse",
                            price: "₹899",
                            image: "https://picsum.photos/300/250?random=4"
                        },
                        {
                            code: "P005",
                            name: "Laptop Backpack",
                            price: "₹1,299",
                            image: "https://picsum.photos/300/250?random=5"
                        },
                        {
                            code: "P006",
                            name: "Power Bank",
                            price: "₹1,599",
                            image: "https://picsum.photos/300/250?random=6"
                        },
                        {
                            code: "P007",
                            name: "USB Keyboard",
                            price: "₹749",
                            image: "https://picsum.photos/300/250?random=7"
                        },
                        {
                            code: "P008",
                            name: "Mechanical Keyboard",
                            price: "₹2,999",
                            image: "https://picsum.photos/300/250?random=8"
                        },
                        {
                            code: "P009",
                            name: "LED Monitor",
                            price: "₹8,999",
                            image: "https://picsum.photos/300/250?random=9"
                        },
                        {
                            code: "P010",
                            name: "Wireless Earbuds",
                            price: "₹1,999",
                            image: "https://picsum.photos/300/250?random=10"
                        }
                    ].map((product, index) => (

                        <div className="col col-12 col-sm-6 col-md-4 col-lg-3 mb-4" key={index}>
                            <div className="card h-100">
                                <img
                                    src={product.image}
                                    className="card-img-top"
                                    alt={product.name}
                                    style={{ height: "250px", objectFit: "cover" }}
                                />

                                <div className="card-body d-flex flex-column">
                                    <h5 className="card-title">{product.name}</h5>
                                    <h6 className="text-success">{product.price}</h6>

                                    <button className="btn btn-primary mt-auto">
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        </div>

                    ))}

                </div>
            </div>

        </div>
    )
}

export default ViewProducts