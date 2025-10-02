import React, { useEffect, useState } from "react"

const App = () => {

  interface Products {
    id: number,
    title: String,
    price: number
    thumbnail: string;
  }

  const [products, setProducts] = useState<Products[]>([])
  const [skip, setSkip] = useState<number>(0)
  const [total, setTotal] = useState<number>(0)
  const [loading, setLoading] = useState<boolean>(false)

  async function fetchProducts(limit = 5, skipValue = 0) {
    try {
      setLoading(true);
      const res = await fetch(`https://dummyjson.com/products?limit=${limit}&skip=${skipValue}`);
      const data = await res.json();

      setProducts((prev) => [...prev, ...data.products]);
      setTotal(data.total);
      setSkip(skipValue + limit);
    } catch (error) {
      console.log("Ошибка при загрузке", error);
    } finally {
      setLoading(false);
    }
  }


  useEffect(() => {
    fetchProducts()
  }, [])

  return (
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 p-6">
        {products.map((p) => (
          <div
            key={p.id}
            className="bg-white rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
          >
            <div className="relative overflow-hidden bg-gray-50">
              <img
                src={p.thumbnail}
                className="h-56 w-full object-cover hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute top-3 right-3 bg-white rounded-full px-3 py-1 shadow-md">
                <span className="text-red-500 font-bold text-sm">${p.price}</span>
              </div>
            </div>

            <div className="p-4">
              <h3 className="text-gray-800 font-semibold text-base leading-snug min-h-[2.5rem] line-clamp-2 hover:text-red-500 transition-colors">
                {p.title}
              </h3>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-self-center">
        <button
          onClick={() => fetchProducts(10, skip)}
          disabled={loading || products.length >= total}
          className="btn btn-primary mt-4 "
        >
          {loading ? "Загрузка..." : "Загрузить ещё"}
        </button>
      </div>


    </div>
  )
}

export default App