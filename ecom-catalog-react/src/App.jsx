import { useEffect, useState } from 'react'
import './App.css'
import ProductList from './ProductList'
import CategoryFilter from './CategoryFilter'
import Cart from './Components/Cart'
import Navbar from './Components/Navbar';
import ProductCard from './Components/ProductCard';
import Footer from './Components/Footer';

function App() {

  const [products,setProducts] = useState([])
  const [categories,setCategories] = useState([])
  const [cart,setCart] = useState([])
  const [viewCart,setViewCart] = useState(false)

  const [selectedCategory,setSelectedCategory] = useState(null)
  const [searchTerm,setSearchTerm] = useState("")
  const [sortOrder,setSortOrder] = useState("asc")

  useEffect(() => {

    fetch('http://localhost:8080/api/products')
    .then(res => res.json())
    .then(data => setProducts(data))

    fetch('http://localhost:8080/api/categories')
    .then(res => res.json())
    .then(data => setCategories(data))

  }, [])

  const addToCart = (product) => {
    setCart([...cart, product])
  }

  const handleSearchChange = (event) =>{
    setSearchTerm(event.target.value)
  }

  const handleSortChange = (event) =>{
    setSortOrder(event.target.value)
  }

  const handleCategorySelect = (categoryId) =>{
    setSelectedCategory(categoryId ? Number(categoryId) : null)
  }
  

  const filteredProducts = products
  .filter(product => {

    return(
      (selectedCategory ? product.category.id === selectedCategory : true)
      &&
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
    )

  })
  .sort((a,b)=>{
    if(sortOrder === "asc"){
      return a.price - b.price
    } else{
      return b.price - a.price
    }
  })

  return (

    <div className='container'>
      <Navbar />
      <h1 className='my-4'>Product Catalog</h1>


      <button
      className="btn btn-primary mb-3"
      onClick={()=>setViewCart(!viewCart)}
      >
      {viewCart ? "Back to Products" : `View Cart (${cart.length})`}
      </button>

      {viewCart ? (

        <Cart cart={cart} />

      ) : (

        <>
        <div className='row align-items-center mb-4'>

          <div className='col-md-3'>
            <CategoryFilter
            categories={categories}
            onSelect={handleCategorySelect}
            />
          </div>

          <div className='col-md-5'>
            <input
            type='text'
            className='form-control'
            placeholder='Search for products'
            onChange={handleSearchChange}
            />
          </div>

          <div className='col-md-4'>
            <select
            className='form-control'
            onChange={handleSortChange}
            >
              <option value="asc">Price Low → High</option>
              <option value="desc">Price High → Low</option>
            </select>
          </div>

        </div>

        <ProductList
        products={filteredProducts}
        addToCart={addToCart}
        />
        <Footer />
        </>
      )}

    </div>
  )
}

export default App