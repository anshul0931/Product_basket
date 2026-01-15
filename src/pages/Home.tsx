import ProductList from "../components/ProductList";
import Basket from "../components/Basket";

export default function Home() {
  return (
    <div className="min-vh-100 d-flex justify-content-center align-items-start pt-4">
      <div style={{ width: "900px" }}>
     

        <div className="row g-4 d-flex justify-content-between align-items-center">
       
          <div className="col-md-4">
            <div className="card shadow-sm h-100">
              <div className="card-header fw-bold text-center">
                Products
              </div>
              <div className="card-body">
                <ProductList />
              </div>
            </div>
          </div>

    
          <div className="col-md-8">
            <div className="card shadow-sm h-100">
              <div className="card-header fw-bold text-center">
                Basket
              </div>
              <div className="card-body">
                <Basket />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
