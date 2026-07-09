import React from 'react'
import Navbar from './Navbar'

const Search = () => {
  return (
    <div>
            <Navbar />
          <div className="container">
              <div className="row">
                  <div className="col col-12">

                      <div className="row">

                          <div className="col col-12 col-md-8">
                              <label className="form-label">Product Code</label>
                              <input type="text" className="form-control" />
                          </div>

                          <div className="col col-12 col-md-4 d-flex align-items-end">
                              <button className="btn btn-primary w-100">
                                  Search
                              </button>
                          </div>

                      </div>

                  </div>
              </div>
          </div>
    </div>
  )
}

export default Search