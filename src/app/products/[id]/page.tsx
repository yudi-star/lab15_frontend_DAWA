import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Product, ApiResponse } from '@/types/product';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

async function getProduct(id: string): Promise<Product | null> {
  try {
    const res = await fetch(`${API_URL}/products/${id}`, {
      cache: 'no-store',
    });

    if (!res.ok) return null;

    const data: ApiResponse<Product> = await res.json();
    return data.success ? data.data : null;
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link
        href="/"
        className="inline-block mb-6 text-gray-600 hover:text-gray-900 transition-colors"
      >
        ← Volver a productos
      </Link>

      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Imagen del producto */}
          {product.imageUrl ? (
            <div className="aspect-square lg:aspect-auto">
              <img
                src={product.imageUrl}
                alt={product.nombre}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="aspect-square lg:aspect-auto bg-gray-100 flex items-center justify-center">
              <span className="text-gray-400 text-lg">Sin imagen</span>
            </div>
          )}

          {/* Información del producto */}
          <div className="p-8">
            {product.category && (
              <span className="inline-block px-3 py-1 text-sm bg-gray-100 text-gray-600 rounded mb-4">
                {product.category.nombre}
              </span>
            )}

            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              {product.nombre}
            </h1>

            <div className="text-3xl font-bold text-gray-900 mb-6">
              ${product.precio}
            </div>

            {product.descripcion && (
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-2">
                  Descripción
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  {product.descripcion}
                </p>
              </div>
            )}

            <div className="pt-6 border-t border-gray-200">
              <button className="w-full bg-gray-900 text-white py-3 rounded-md hover:bg-gray-800 transition-colors">
                Agregar al carrito
              </button>
            </div>

            <div className="pt-6 border-t border-gray-200 mt-6 text-sm text-gray-500">
              ID del producto: {product.id}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}