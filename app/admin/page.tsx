'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Package, FileText, Users, BarChart3, Plus, Edit, Trash2, LogOut, Shield, AlertCircle } from 'lucide-react';
import { Product, BlogPost, Testimonial } from '@/lib/data';
import ProductModal from '@/components/admin/ProductModal';
import BlogModal from '@/components/admin/BlogModal';
import TestimonialModal from '@/components/admin/TestimonialModal';

export default function AdminPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('products');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [username, setUsername] = useState('');

  // Data states
  const [products, setProducts] = useState<Product[]>([]);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [dataLoading, setDataLoading] = useState(true);

  // Modal states
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [blogModalOpen, setBlogModalOpen] = useState(false);
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);
  const [testimonialModalOpen, setTestimonialModalOpen] = useState(false);
  const [selectedTestimonial, setSelectedTestimonial] = useState<Testimonial | null>(null);

  useEffect(() => {
    checkAuth();
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      fetchAllData();
    }
  }, [isAuthenticated]);

  const checkAuth = async () => {
    try {
      const response = await fetch('/api/auth/check');
      if (response.ok) {
        const data = await response.json();
        setIsAuthenticated(true);
        setUsername(data.data?.username || 'Admin');
      } else {
        router.push('/login');
      }
    } catch (error) {
      router.push('/login');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchAllData = async () => {
    setDataLoading(true);
    try {
      const [productsRes, blogRes, testimonialsRes] = await Promise.all([
        fetch('/api/products'),
        fetch('/api/blog'),
        fetch('/api/testimonials'),
      ]);

      if (productsRes.ok) {
        const productsData = await productsRes.json();
        setProducts(productsData.data || []);
      }

      if (blogRes.ok) {
        const blogData = await blogRes.json();
        setBlogPosts(blogData.data || []);
      }

      if (testimonialsRes.ok) {
        const testimonialsData = await testimonialsRes.json();
        setTestimonials(testimonialsData.data || []);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setDataLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/login');
    } catch (error) {
      router.push('/login');
    }
  };

  // Product handlers
  const handleCreateProduct = () => {
    setSelectedProduct(null);
    setProductModalOpen(true);
  };

  const handleEditProduct = (product: Product) => {
    setSelectedProduct(product);
    setProductModalOpen(true);
  };

  const handleDeleteProduct = async (id: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus produk ini?')) return;

    try {
      const response = await fetch(`/api/products/${id}`, { method: 'DELETE' });
      if (response.ok) {
        fetchAllData();
      } else {
        alert('Gagal menghapus produk');
      }
    } catch (error) {
      alert('Terjadi kesalahan saat menghapus produk');
    }
  };

  // Blog handlers
  const handleCreateBlog = () => {
    setSelectedBlog(null);
    setBlogModalOpen(true);
  };

  const handleEditBlog = (post: BlogPost) => {
    setSelectedBlog(post);
    setBlogModalOpen(true);
  };

  const handleDeleteBlog = async (id: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus artikel ini?')) return;

    try {
      const response = await fetch(`/api/blog/${id}`, { method: 'DELETE' });
      if (response.ok) {
        fetchAllData();
      } else {
        alert('Gagal menghapus artikel');
      }
    } catch (error) {
      alert('Terjadi kesalahan saat menghapus artikel');
    }
  };

  // Testimonial handlers
  const handleCreateTestimonial = () => {
    setSelectedTestimonial(null);
    setTestimonialModalOpen(true);
  };

  const handleEditTestimonial = (testimonial: Testimonial) => {
    setSelectedTestimonial(testimonial);
    setTestimonialModalOpen(true);
  };

  const handleDeleteTestimonial = async (id: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus testimoni ini?')) return;

    try {
      const response = await fetch(`/api/testimonials/${id}`, { method: 'DELETE' });
      if (response.ok) {
        fetchAllData();
      } else {
        alert('Gagal menghapus testimoni');
      }
    } catch (error) {
      alert('Terjadi kesalahan saat menghapus testimoni');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 pt-20">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <>
      <div className="pt-20 min-h-screen bg-gray-50">
        {/* Header */}
        <section className="bg-white border-b border-gray-200 sticky top-20 z-30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <Shield className="w-8 h-8 text-green-600" />
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
                  <p className="text-sm text-gray-600">Selamat datang, {username}</p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
            <div className="flex space-x-4 border-b border-gray-200">
              <button
                onClick={() => setActiveTab('products')}
                className={`px-4 py-2 font-medium border-b-2 transition-colors ${
                  activeTab === 'products'
                    ? 'border-green-600 text-green-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                <Package className="w-4 h-4 inline mr-2" />
                Produk ({products.length})
              </button>
              <button
                onClick={() => setActiveTab('blog')}
                className={`px-4 py-2 font-medium border-b-2 transition-colors ${
                  activeTab === 'blog'
                    ? 'border-green-600 text-green-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                <FileText className="w-4 h-4 inline mr-2" />
                Artikel ({blogPosts.length})
              </button>
              <button
                onClick={() => setActiveTab('testimonials')}
                className={`px-4 py-2 font-medium border-b-2 transition-colors ${
                  activeTab === 'testimonials'
                    ? 'border-green-600 text-green-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                <Users className="w-4 h-4 inline mr-2" />
                Testimoni ({testimonials.length})
              </button>
              <button
                onClick={() => setActiveTab('stats')}
                className={`px-4 py-2 font-medium border-b-2 transition-colors ${
                  activeTab === 'stats'
                    ? 'border-green-600 text-green-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                <BarChart3 className="w-4 h-4 inline mr-2" />
                Statistik
              </button>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-8">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            {dataLoading ? (
              <div className="text-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
                <p className="text-gray-600">Memuat data...</p>
              </div>
            ) : (
              <>
                {/* Products Tab */}
                {activeTab === 'products' && (
                  <div>
                    <div className="flex justify-between items-center mb-6">
                      <h2 className="text-2xl font-bold text-gray-900">Manajemen Produk</h2>
                      <button
                        onClick={handleCreateProduct}
                        className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Tambah Produk
                      </button>
                    </div>
                    <div className="bg-white rounded-lg shadow overflow-hidden">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Produk
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Kategori
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Harga
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Status
                            </th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Aksi
                            </th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {products.length === 0 ? (
                            <tr>
                              <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                                <AlertCircle className="w-12 h-12 mx-auto mb-2 text-gray-400" />
                                <p>Belum ada produk. Klik "Tambah Produk" untuk menambahkan.</p>
                              </td>
                            </tr>
                          ) : (
                            products.map((product) => (
                              <tr key={product.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="text-sm font-medium text-gray-900">{product.name}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                                    {product.category}
                                  </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                  Rp {product.price.toLocaleString('id-ID')}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  {product.featured ? (
                                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800">
                                      Unggulan
                                    </span>
                                  ) : (
                                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-800">
                                      Aktif
                                    </span>
                                  )}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                  <button
                                    onClick={() => handleEditProduct(product)}
                                    className="text-green-600 hover:text-green-900 mr-4"
                                  >
                                    <Edit className="w-4 h-4 inline" />
                                  </button>
                                  <button
                                    onClick={() => handleDeleteProduct(product.id)}
                                    className="text-red-600 hover:text-red-900"
                                  >
                                    <Trash2 className="w-4 h-4 inline" />
                                  </button>
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* Blog Tab */}
                {activeTab === 'blog' && (
                  <div>
                    <div className="flex justify-between items-center mb-6">
                      <h2 className="text-2xl font-bold text-gray-900">Manajemen Artikel</h2>
                      <button
                        onClick={handleCreateBlog}
                        className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Tambah Artikel
                      </button>
                    </div>
                    <div className="bg-white rounded-lg shadow overflow-hidden">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Judul
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Penulis
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Tanggal
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Kategori
                            </th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Aksi
                            </th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {blogPosts.length === 0 ? (
                            <tr>
                              <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                                <AlertCircle className="w-12 h-12 mx-auto mb-2 text-gray-400" />
                                <p>Belum ada artikel. Klik "Tambah Artikel" untuk menambahkan.</p>
                              </td>
                            </tr>
                          ) : (
                            blogPosts.map((post) => (
                              <tr key={post.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4">
                                  <div className="text-sm font-medium text-gray-900">{post.title}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                  {post.author}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                  {new Date(post.date).toLocaleDateString('id-ID')}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <span className="px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                                    {post.category}
                                  </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                  <button
                                    onClick={() => handleEditBlog(post)}
                                    className="text-green-600 hover:text-green-900 mr-4"
                                  >
                                    <Edit className="w-4 h-4 inline" />
                                  </button>
                                  <button
                                    onClick={() => handleDeleteBlog(post.id)}
                                    className="text-red-600 hover:text-red-900"
                                  >
                                    <Trash2 className="w-4 h-4 inline" />
                                  </button>
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* Testimonials Tab */}
                {activeTab === 'testimonials' && (
                  <div>
                    <div className="flex justify-between items-center mb-6">
                      <h2 className="text-2xl font-bold text-gray-900">Manajemen Testimoni</h2>
                      <button
                        onClick={handleCreateTestimonial}
                        className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Tambah Testimoni
                      </button>
                    </div>
                    <div className="bg-white rounded-lg shadow overflow-hidden">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Nama
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Rating
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Produk
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Komentar
                            </th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Aksi
                            </th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {testimonials.length === 0 ? (
                            <tr>
                              <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                                <AlertCircle className="w-12 h-12 mx-auto mb-2 text-gray-400" />
                                <p>Belum ada testimoni. Klik "Tambah Testimoni" untuk menambahkan.</p>
                              </td>
                            </tr>
                          ) : (
                            testimonials.map((testimonial) => (
                              <tr key={testimonial.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="text-sm font-medium text-gray-900">{testimonial.name}</div>
                                  <div className="text-sm text-gray-500">{testimonial.role}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="text-sm text-gray-900">{testimonial.rating}/5 ⭐</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                  {testimonial.product || '-'}
                                </td>
                                <td className="px-6 py-4">
                                  <div className="text-sm text-gray-900 line-clamp-2">{testimonial.comment}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                  <button
                                    onClick={() => handleEditTestimonial(testimonial)}
                                    className="text-green-600 hover:text-green-900 mr-4"
                                  >
                                    <Edit className="w-4 h-4 inline" />
                                  </button>
                                  <button
                                    onClick={() => handleDeleteTestimonial(testimonial.id)}
                                    className="text-red-600 hover:text-red-900"
                                  >
                                    <Trash2 className="w-4 h-4 inline" />
                                  </button>
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* Stats Tab */}
                {activeTab === 'stats' && (
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Statistik</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                      <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-gray-600">Total Produk</p>
                            <p className="text-3xl font-bold text-gray-900 mt-2">{products.length}</p>
                          </div>
                          <Package className="w-12 h-12 text-green-600" />
                        </div>
                      </div>
                      <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-gray-600">Total Artikel</p>
                            <p className="text-3xl font-bold text-gray-900 mt-2">{blogPosts.length}</p>
                          </div>
                          <FileText className="w-12 h-12 text-blue-600" />
                        </div>
                      </div>
                      <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-gray-600">Total Testimoni</p>
                            <p className="text-3xl font-bold text-gray-900 mt-2">{testimonials.length}</p>
                          </div>
                          <Users className="w-12 h-12 text-purple-600" />
                        </div>
                      </div>
                      <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-gray-600">Rating Rata-rata</p>
                            <p className="text-3xl font-bold text-gray-900 mt-2">
                              {testimonials.length > 0
                                ? (testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length).toFixed(1)
                                : '0.0'}
                            </p>
                          </div>
                          <BarChart3 className="w-12 h-12 text-yellow-600" />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </section>
      </div>

      {/* Modals */}
      <ProductModal
        isOpen={productModalOpen}
        onClose={() => {
          setProductModalOpen(false);
          setSelectedProduct(null);
        }}
        onSave={fetchAllData}
        product={selectedProduct}
      />

      <BlogModal
        isOpen={blogModalOpen}
        onClose={() => {
          setBlogModalOpen(false);
          setSelectedBlog(null);
        }}
        onSave={fetchAllData}
        post={selectedBlog}
      />

      <TestimonialModal
        isOpen={testimonialModalOpen}
        onClose={() => {
          setTestimonialModalOpen(false);
          setSelectedTestimonial(null);
        }}
        onSave={fetchAllData}
        testimonial={selectedTestimonial}
        products={products.map(p => ({ id: p.id, name: p.name }))}
      />
    </>
  );
}
