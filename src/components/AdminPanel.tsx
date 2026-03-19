import React, { useState } from 'react';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { X, Plus, Image as ImageIcon, Package, Tag, DollarSign, FileText } from 'lucide-react';
import { cn } from '../lib/utils';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AdminPanel({ isOpen, onClose }: AdminPanelProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: 'Unstitched',
    imageUrl: '',
    stock: '10'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addDoc(collection(db, 'products'), {
        ...formData,
        price: Number(formData.price),
        stock: Number(formData.stock),
        createdAt: serverTimestamp()
      });
      setFormData({
        name: '',
        description: '',
        price: '',
        category: 'Unstitched',
        imageUrl: '',
        stock: '10'
      });
      onClose();
      alert('Product added successfully!');
    } catch (error) {
      console.error('Error adding product:', error);
      alert('Failed to add product.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={cn(
      "fixed inset-0 z-[100] flex items-center justify-center p-4 transition-all duration-300",
      isOpen ? "opacity-100 visible" : "opacity-0 invisible"
    )}>
      <div className="absolute inset-0 bg-stone-900/60 backdrop-blur-md" onClick={onClose} />
      
      <div className="relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden">
        <div className="flex justify-between items-center p-6 border-b border-stone-100">
          <h2 className="text-xl font-bold text-stone-900">Add New Product</h2>
          <button onClick={onClose} className="p-2 hover:bg-stone-50 rounded-full transition-colors">
            <X className="w-5 h-5 text-stone-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6 max-h-[80vh] overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Name */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-stone-700 flex items-center space-x-2">
                <Tag className="w-4 h-4" />
                <span>Product Name</span>
              </label>
              <input 
                required
                type="text"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-stone-900 focus:border-transparent outline-none transition-all"
                placeholder="e.g. Embroidered Lawn Suit"
              />
            </div>

            {/* Category */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-stone-700 flex items-center space-x-2">
                <Package className="w-4 h-4" />
                <span>Category</span>
              </label>
              <select 
                value={formData.category}
                onChange={e => setFormData({...formData, category: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-stone-900 focus:border-transparent outline-none transition-all"
              >
                <option>Unstitched</option>
                <option>Ready-to-Wear</option>
                <option>Formal</option>
                <option>Luxury</option>
                <option>Accessories</option>
              </select>
            </div>

            {/* Price */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-stone-700 flex items-center space-x-2">
                <DollarSign className="w-4 h-4" />
                <span>Price (PKR)</span>
              </label>
              <input 
                required
                type="number"
                value={formData.price}
                onChange={e => setFormData({...formData, price: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-stone-900 focus:border-transparent outline-none transition-all"
                placeholder="e.g. 4500"
              />
            </div>

            {/* Stock */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-stone-700 flex items-center space-x-2">
                <Package className="w-4 h-4" />
                <span>Initial Stock</span>
              </label>
              <input 
                required
                type="number"
                value={formData.stock}
                onChange={e => setFormData({...formData, stock: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-stone-900 focus:border-transparent outline-none transition-all"
                placeholder="e.g. 10"
              />
            </div>
          </div>

          {/* Image URL */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-stone-700 flex items-center space-x-2">
              <ImageIcon className="w-4 h-4" />
              <span>Image URL</span>
            </label>
            <input 
              required
              type="url"
              value={formData.imageUrl}
              onChange={e => setFormData({...formData, imageUrl: e.target.value})}
              className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-stone-900 focus:border-transparent outline-none transition-all"
              placeholder="https://images.unsplash.com/..."
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-stone-700 flex items-center space-x-2">
              <FileText className="w-4 h-4" />
              <span>Description</span>
            </label>
            <textarea 
              required
              rows={4}
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
              className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-stone-900 focus:border-transparent outline-none transition-all resize-none"
              placeholder="Describe the fabric, embroidery, and style..."
            />
          </div>

          <button 
            disabled={loading}
            type="submit"
            className="w-full bg-stone-900 text-white py-4 rounded-2xl font-bold hover:bg-stone-800 transition-all active:scale-[0.99] disabled:opacity-50 flex items-center justify-center space-x-2"
          >
            {loading ? (
              <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <Plus className="w-5 h-5" />
                <span>Add Product</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
