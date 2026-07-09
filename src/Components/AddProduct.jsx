import React from 'react'
import Navbar from './Navbar'

const AddProduct = () => {
  return (
    <div>  
        <Navbar />
          <div className="container">
              <div className="row">
                  <div className="col col-12">

                      <div className="row">

                          <div className="col col-12 col-md-6 mb-3">
                              <label className="form-label">Product Code</label>
                              <input type="text" className="form-control" />
                          </div>

                          <div className="col col-12 col-md-6 mb-3">
                              <label className="form-label">Product Name</label>
                              <input type="text" className="form-control" />
                          </div>

                          <div className="col col-12 col-md-6 mb-3">
                              <label className="form-label">Category</label>
                              <input type="text" className="form-control" />
                          </div>

                          <div className="col col-12 col-md-6 mb-3">
                              <label className="form-label">Brand</label>
                              <input type="text" className="form-control" />
                          </div>

                          <div className="col col-12 col-md-6 mb-3">
                              <label className="form-label">Price</label>
                              <input type="number" className="form-control" />
                          </div>

                          <div className="col col-12 col-md-6 mb-3">
                              <label className="form-label">Discount (%)</label>
                              <input type="number" className="form-control" />
                          </div>

                          <div className="col col-12 col-md-6 mb-3">
                              <label className="form-label">Stock Quantity</label>
                              <input type="number" className="form-control" />
                          </div>

                          <div className="col col-12 col-md-6 mb-3">
                              <label className="form-label">Rating</label>
                              <input type="number" step="0.1" className="form-control" />
                          </div>

                          <div className="col col-12 col-md-6 mb-3">
                              <label className="form-label">Product Image URL</label>
                              <input type="text" className="form-control" />
                          </div>

                          <div className="col col-12 col-md-6 mb-3">
                              <label className="form-label">Description</label>
                              <textarea className="form-control" rows="3"></textarea>
                          </div>

                          <div className="col-12 text-center">
                              <button className="btn btn-primary">
                                  Submit
                              </button>
                          </div>

                      </div>

                  </div>
              </div>
          </div>   </div>
  )
}

export default AddProduct