// src/pages/AllProducts.tsx

import { useEffect, useMemo, useState } from "react"
import { Link } from "react-router-dom"
import type { Product } from "../data/products"
import { PRODUCTS as LOCAL_PRODUCTS } from "../data/products"

// optional firestore fetch (modular)
import { getApp, initializeApp } from "firebase/app"
// Removed 'startAfter' import as the pagination logic is not implemented
import { getFirestore, collection, getDocs, query, orderBy, limit } from "firebase/firestore"

// Define accent colors matching the Navbar/Home components
const ACCENT_COLOR_CLASS = "bg-amber-800 hover:bg-amber-700"
const BASE_TEXT_CLASS = "text-gray-900"

// Removed 'startAfterDoc' parameter since pagination logic is not used in the query
async function fetchProductsFromFirestore(limitCount = 100): Promise<Product[]> {
  try {
    let app
    try { app = getApp() } catch (e) {
      const cfg = {
        apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
        authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
        projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
        storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
        messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
        appId: import.meta.env.VITE_FIREBASE_APP_ID,
      }
      if (!cfg.apiKey || !cfg.projectId) throw new Error("Firebase not configured")
      app = initializeApp(cfg)
    }
    const db = getFirestore(app)
    
    // FIX: Removed unused 'startAfter' logic from the query
    const q = query(collection(db, "products"), orderBy("createdAt", "desc"), limit(limitCount))
    
    const snap = await getDocs(q)
    return snap.docs.map(d => {
      const data = d.data() as any
      return {
        id: d.id,
        title: data.title || "",
        brand: data.brand || "", // Assuming 'brand' is now part of Product type
        description: data.description || "",
        price: Number(data.price || 0),
        regularPrice: data.regularPrice ? Number(data.regularPrice) : undefined,
        images: Array.isArray(data.images) ? data.images : (data.images ? [data.images] : []),
        category: data.category || "Uncategorized", // Added fallback for category
      } as Product
    })
  } catch (err) {
    throw err
  }
}

export default function AllProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // UI state
  const [q, setQ] = useState("")
  const [category, setCategory] = useState<string | null>(null)
  const [sort, setSort] = useState<"featured" | "price-asc" | "price-desc">("featured")
  const [perPage] = useState(12) // items shown initially
  const [visibleCount, setVisibleCount] = useState(perPage)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    fetchProductsFromFirestore(200)
      .then(arr => {
        if (!mounted) return
        if (Array.isArray(arr) && arr.length) setProducts(arr)
        else setProducts(LOCAL_PRODUCTS)
      })
      .catch(() => {
        setProducts(LOCAL_PRODUCTS)
        setError("Firestore connection error — showing local products.")
      })
      .finally(() => { if (mounted) setLoading(false) })
    return () => { mounted = false }
  }, [])

  // derived categories
  const categories = useMemo(() => {
    const s = new Set<string>()
    // FIX: Removed 'any' cast, relying on the fixed Product type
    products.forEach((p) => { if (p?.category) s.add(p.category) })
    return Array.from(s)
  }, [products])

  const filtered = useMemo(() => {
    let list = products.slice()
    if (category) list = list.filter(p => p.category === category)
    if (q.trim()) {
      const s = q.trim().toLowerCase()
      list = list.filter(p =>
        (p.title || "").toString().toLowerCase().includes(s) ||
        (p.brand || "").toString().toLowerCase().includes(s) || // Added brand search
        (p.description || "").toString().toLowerCase().includes(s)
      )
    }
    if (sort === "price-asc") list.sort((a, b) => (a.price || 0) - (b.price || 0))
    if (sort === "price-desc") list.sort((a, b) => (b.price || 0) - (a.price || 0))
    return list
  }, [products, q, category, sort])

  const shown = filtered.slice(0, visibleCount)
  const canLoadMore = visibleCount < filtered.length

  return (
    // FIX: Changed background to match the website's aesthetic
    <div className="min-h-screen bg-white py-12">
      <div className="max-w-screen-xl mx-auto px-6">
        
        {/* Header and Filter/Sort Bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 border-b pb-4">
          <div>
            <h1 className={`text-3xl md:text-4xl font-serif font-bold ${BASE_TEXT_CLASS}`}>Shop All Fragrances</h1>
            <p className="text-sm text-gray-500 mt-1">{filtered.length} items found — {error ? <span className="text-red-500">{error}</span> : null}</p>
          </div>

          {/* Search, Category, Sort Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
            <div className="flex items-center bg-gray-50 border border-gray-200 rounded px-3 py-2">
              <svg className="w-5 h-5 text-gray-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z" />
              </svg>
              <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search by Brand or Note" className="outline-none text-sm w-48 md:w-64 bg-transparent" />
              {q && <button onClick={() => setQ("")} className="ml-2 text-sm text-gray-500 hover:text-gray-900">✕</button>}
            </div>

            <select value={category ?? ""} onChange={e => setCategory(e.target.value || null)} className="text-sm rounded border border-gray-300 px-3 py-2 bg-white text-gray-700">
              <option value="">All Categories</option>
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>

            <select value={sort} onChange={e => setSort(e.target.value as any)} className="text-sm rounded border border-gray-300 px-3 py-2 bg-white text-gray-700">
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12 text-gray-500">Loading fragrances...</div>
        ) : (
          <>
            <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {shown.map(p => (
                <article 
                  key={p.id} 
                  className="bg-white rounded-md border border-gray-100 shadow-lg hover:shadow-2xl transition duration-500 overflow-hidden flex flex-col group transform hover:-translate-y-1"
                >
                  <Link to={`/product/${p.id}`} className="block relative">
                    <div className="w-full h-72 overflow-hidden bg-gray-100">
                      <img src={p.images?.[0] || "/placeholder.png"} alt={p.title} className="w-full h-full object-cover transform transition duration-700 group-hover:scale-110" loading="lazy" />
                    </div>
                  </Link>

                  <div className="p-4 flex-1 flex flex-col">
                    {/* Brand Name */}
                    <p className={`text-sm font-bold uppercase text-amber-800 tracking-widest`}>{p.brand}</p>
                    
                    {/* Title */}
                    <h3 className="text-xl font-serif font-extrabold text-gray-900 leading-snug mt-1">{p.title}</h3>
                    <p className="text-xs text-gray-500 mt-2 line-clamp-2">{typeof p.description === "string" ? p.description : ""}</p>

                    <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                      <div>
                        {/* Price */}
                        <div className="text-lg font-bold text-gray-900">৳{Number(p.price).toLocaleString()} +</div>
                        <div className="text-xs text-gray-500 uppercase tracking-wider">Starting Decant Price</div>
                      </div>

                      <div className="flex items-center gap-2">
                        {/* FIX: Changed Buy button style to match gold/amber theme */}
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
              <div className="text-center py-12 text-xl text-gray-500">No fragrances matched your selection.</div>
            )}

            {/* Load More/Show Less Button */}
            {filtered.length > perPage && (
              <div className="mt-12 flex justify-center">
                {canLoadMore ? (
                  <button onClick={() => setVisibleCount(c => c + perPage)} className="px-6 py-3 bg-gray-100 rounded-full text-gray-700 hover:bg-gray-200 transition duration-150 font-medium">Load More ({filtered.length - visibleCount} left)</button>
                ) : (
                  <button onClick={() => setVisibleCount(perPage)} className="px-6 py-3 bg-white border border-gray-300 rounded-full text-gray-700 hover:bg-gray-50 transition duration-150 font-medium">Show Less</button>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}