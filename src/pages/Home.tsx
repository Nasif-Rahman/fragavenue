import { Link } from "react-router-dom"
import { PRODUCTS } from "../data/products"
import type { Product } from "../data/products"
import { useMemo, useState } from "react"
// Assuming Product type now includes 'brand'

export default function Home() {
  const [q, setQ] = useState("")
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [sort, setSort] = useState<"featured" | "price-asc" | "price-desc">("featured")

  // derive categories from PRODUCTS (unique)
  const categories = useMemo(() => {
    const set = new Set<string>()
    PRODUCTS.forEach((p: any) => {
      if ((p as any).category) set.add((p as any).category)
    })
    return Array.from(set)
  }, [])

  // filtered + sorted list (Logic remains the same)
  const filtered = useMemo(() => {
    let list = PRODUCTS.slice()
    if (activeCategory) {
      list = list.filter((p: any) => p.category === activeCategory)
    }
    if (q.trim()) {
      const s = q.trim().toLowerCase()
      list = list.filter((p) =>
        (p.title || "").toString().toLowerCase().includes(s) ||
        ((p as any).brand || "").toString().toLowerCase().includes(s) ||
        (p.description || "").toString().toLowerCase().includes(s)
      )
    }
    if (sort === "price-asc") list.sort((a, b) => (a.price || 0) - (b.price || 0))
    if (sort === "price-desc") list.sort((a, b) => (b.price || 0) - (a.price || 0))
    return list
  }, [q, activeCategory, sort])

  // --- Dynamic Styling Variables ---
  const ACCENT_COLOR_CLASS = "bg-amber-800 hover:bg-amber-700" // Deep, rich amber/gold for primary CTAs
  const ACCENT_TEXT_CLASS = "text-amber-800"
  const BASE_TEXT_CLASS = "text-gray-900"
  
  // NEW RELIABLE PLACEHOLDER: Using Lorem Picsum for a generic aesthetic image
  const HERO_IMAGE_URL = "https://picsum.photos/id/1015/800/800"; // A dark, atmospheric forest image that works well as a background


  return (
    <div className="min-h-screen bg-white">
      {/* HERO SECTION: White background, Gold accent */}
      <section className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-screen-xl mx-auto px-6 py-20 lg:py-32 flex flex-col lg:flex-row items-center gap-12">
          
          <div className="flex-1 max-w-xl order-2 lg:order-1">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-serif font-extrabold leading-tight tracking-tight text-gray-900">
              Curate Your Scent Journey
            </h1>
            <p className={`mt-4 text-gray-600 max-w-xl text-xl font-light`}>
              Explore luxury fragrances in curated decant sizes (3ml, 5ml, 10ml).
              Find your signature scent without the commitment.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link 
                to="/shop" 
                className={`inline-flex items-center justify-center ${ACCENT_COLOR_CLASS} text-white px-8 py-3 rounded-full font-bold uppercase tracking-wider shadow-xl shadow-amber-800/50 transition duration-300 transform hover:scale-[1.02]`}
              >
                Start Exploring
              </Link>
              <Link 
                to="/brands" 
                className="inline-flex items-center justify-center border border-gray-300 px-8 py-3 rounded-full text-gray-700 hover:border-gray-500 hover:text-gray-900 transition duration-200"
              >
                View All Brands
              </Link>
            </div>

            {/* Search & Sort Functionality */}
            <div className="mt-12 flex flex-col sm:flex-row gap-3 items-center p-3 rounded-md bg-gray-50 border border-gray-200">
              <div className="flex-1 flex items-center rounded-sm text-sm">
                <svg className="w-5 h-5 text-gray-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z"></path>
                </svg>
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search by Fragrance, Note, or Brand..."
                  className="bg-transparent outline-none w-full text-gray-900 placeholder-gray-500 font-light"
                  aria-label="Search perfumes"
                />
                {q && <button onClick={() => setQ("")} className="text-sm text-gray-500 px-2 hover:text-gray-900 transition">✕</button>}
              </div>

              <select 
                value={sort} 
                onChange={(e) => setSort(e.target.value as any)} 
                className="text-sm rounded-sm border border-gray-300 px-4 py-2 bg-white text-gray-900 font-medium shadow-sm appearance-none"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* HERO IMAGE: Updated source with reliable placeholder */}
          <div className="w-full lg:w-1/2 order-1 lg:order-2 hidden md:block">
            <div className="rounded-xl overflow-hidden shadow-2xl shadow-gray-400/30 border border-gray-100 transform hover:scale-[1.01] transition duration-500">
              <img 
                src={HERO_IMAGE_URL} // Using the more reliable Picsum URL
                alt="A sleek decant bottle next to a luxury perfume bottle" 
                className="w-full h-96 lg:h-[550px] object-cover object-center transition duration-500 hover:opacity-95" 
              />
            </div>
          </div>
        </div>
      </section>
      
      {/* Category/Brand Filter Strip */}
      <section className="max-w-screen-xl mx-auto px-6 py-10 lg:py-12">
        <div className="flex items-center justify-between mb-6 border-b pb-3 border-gray-100">
          <h2 className={`text-3xl font-serif font-bold ${BASE_TEXT_CLASS} tracking-wide`}>Curated Selection</h2>
          <div className="text-md text-gray-500">{filtered.length} Fragrances Found</div>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-4">
          <button
            onClick={() => setActiveCategory(null)}
            className={`flex-shrink-0 px-5 py-2 rounded-full text-md font-semibold transition duration-200 ${!activeCategory ? `${ACCENT_COLOR_CLASS} text-white shadow-md` : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"}`}
          >
            All Collections
          </button>
          
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActiveCategory((s) => (s === c ? null : c))}
              className={`flex-shrink-0 px-5 py-2 rounded-full text-md font-semibold transition duration-200 ${activeCategory === c ? `${ACCENT_COLOR_CLASS} text-white shadow-md` : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"}`}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      {/* Products Grid (Cards look great on white) */}
      <section className="max-w-screen-xl mx-auto px-6 pb-20">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p: Product & { brand?: string }) => (
            <article 
              key={p.id} 
              className="bg-white rounded-md border border-gray-100 shadow-lg hover:shadow-2xl transition duration-500 overflow-hidden flex flex-col group transform hover:-translate-y-1" // Added dynamic classes
            >
              <Link to={`/product/${p.id}`} className="block relative">
                <div className="w-full h-72 overflow-hidden bg-gray-100">
                  <img 
                    src={p.images[0]} 
                    alt={p.title} 
                    className="w-full h-full object-cover transform transition duration-700 group-hover:scale-110" // Slow, dramatic zoom
                    loading="lazy" 
                  />
                </div>
              </Link>

              <div className="p-5 flex-1 flex flex-col">
                {/* Brand name stands out */}
                <p className={`text-sm font-bold uppercase ${ACCENT_TEXT_CLASS} tracking-widest`}>{p.brand || p.category}</p>
                
                <h3 className={`text-xl font-serif font-extrabold ${BASE_TEXT_CLASS} leading-snug mt-1`}>{p.title}</h3>
                
                <p className="text-sm text-gray-600 mt-2 line-clamp-2">{typeof p.description === "string" ? p.description : ""}</p>

                <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <div className="text-lg font-bold text-gray-900">৳{p.price.toLocaleString()} +</div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider">Starting Decant Price</div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link 
                      to={`/product/${p.id}`} 
                      className={`px-4 py-2 ${ACCENT_COLOR_CLASS} text-white text-sm rounded-sm font-bold shadow-md transition duration-200`}
                    >
                      SELECT VOLUME
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-xl text-gray-500">
            😢 No fragrances matched your selection. Please adjust your filters.
          </div>
        )}
      </section>
    </div>
  )
}