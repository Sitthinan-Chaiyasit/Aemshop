import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'

export default function AdminProducts() {
  const [products, setProducts] = useState([])
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
    image_url: '',
    stock: 0
  })
  const [isEditing, setIsEditing] = useState(false)
  const [editId, setEditId] = useState(null)

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Error:', error)
    } else {
      setProducts(data || [])
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (isEditing) {
      // แก้ไขสินค้า
      const { error } = await supabase
        .from('products')
        .update(formData)
        .eq('id', editId)
      
      if (error) alert('เกิดข้อผิดพลาด: ' + error.message)
      else {
        alert('แก้ไขสินค้าสำเร็จ!')
        setIsEditing(false)
        setEditId(null)
      }
    } else {
      // เพิ่มสินค้าใหม่
      const { error } = await supabase
        .from('products')
        .insert([formData])
      
      if (error) alert('เกิดข้อผิดพลาด: ' + error.message)
      else alert('เพิ่มสินค้าสำเร็จ!')
    }
    
    setFormData({ name: '', price: '', description: '', image_url: '', stock: 0 })
    fetchProducts()
  }

  const handleEdit = (product) => {
    setFormData({
      name: product.name,
      price: product.price,
      description: product.description || '',
      image_url: product.image_url || '',
      stock: product.stock || 0
    })
    setIsEditing(true)
    setEditId(product.id)
  }

  const handleDelete = async (id) => {
    if (confirm('ต้องการลบสินค้านี้?')) {
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id)
      
      if (error) alert('เกิดข้อผิดพลาด: ' + error.message)
      else {
        alert('ลบสินค้าสำเร็จ!')
        fetchProducts()
      }
    }
  }

  const handleCancel = () => {
    setIsEditing(false)
    setEditId(null)
    setFormData({ name: '', price: '', description: '', image_url: '', stock: 0 })
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-gray-800">
          จัดการสินค้า - Admin Panel
        </h1>

        {/* ฟอร์มเพิ่ม/แก้ไขสินค้า */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-bold mb-4">
            {isEditing ? 'แก้ไขสินค้า' : 'เพิ่มสินค้าใหม่'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">ชื่อสินค้า</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full border border-gray-300 rounded-md p-2"
                placeholder="เช่น เสื้อยืดคอกลม"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">ราคา (บาท)</label>
              <input
                type="number"
                required
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData({...formData, price: e.target.value})}
                className="w-full border border-gray-300 rounded-md p-2"
                placeholder="299"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">คำอธิบาย</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="w-full border border-gray-300 rounded-md p-2"
                rows="3"
                placeholder="รายละเอียดสินค้า..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">URL รูปภาพ</label>
              <input
                type="url"
                value={formData.image_url}
                onChange={(e) => setFormData({...formData, image_url: e.target.value})}
                className="w-full border border-gray-300 rounded-md p-2"
                placeholder="https://example.com/image.jpg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">จำนวนสต็อก</label>
              <input
                type="number"
                value={formData.stock}
                onChange={(e) => setFormData({...formData, stock: e.target.value})}
                className="w-full border border-gray-300 rounded-md p-2"
                placeholder="10"
              />
            </div>

            <div className="flex gap-2">
              <button 
                type="submit" 
                className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-md"
              >
                {isEditing ? 'บันทึกการแก้ไข' : 'เพิ่มสินค้า'}
              </button>
              {isEditing && (
                <button 
                  type="button"
                  onClick={handleCancel}
                  className="bg-gray-400 hover:bg-gray-500 text-white px-6 py-2 rounded-md"
                >
                  ยกเลิก
                </button>
              )}
            </div>
          </form>
        </div>

        {/* แสดงรายการสินค้า */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold mb-4">รายการสินค้าทั้งหมด</h2>
          
          {products.length === 0 ? (
            <p className="text-gray-500">ยังไม่มีสินค้า</p>
          ) : (
            <div className="grid gap-4">
              {products.map(product => (
                <div key={product.id} className="border rounded-lg p-4 flex justify-between items-start">
                  <div className="flex gap-4">
                    {product.image_url && (
                      <img 
                        src={product.image_url} 
                        alt={product.name}
                        className="w-20 h-20 object-cover rounded"
                      />
                    )}
                    <div>
                      <h3 className="font-bold text-lg">{product.name}</h3>
                      <p className="text-green-600 font-semibold">{product.price} บาท</p>
                      <p className="text-gray-600 text-sm">{product.description}</p>
                      <p className="text-sm text-gray-500">สต็อก: {product.stock} ชิ้น</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => handleEdit(product)}
                      className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded"
                    >
                      แก้ไข
                    </button>
                    <button 
                      onClick={() => handleDelete(product.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
                    >
                      ลบ
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
```

5. **กด Save** (Ctrl + S)

## โครงสร้างไฟล์ที่ถูกต้อง:
```
frontend/
├── .env.local
├── lib/
│   └── supabase.js
├── pages/
│   ├── index.js
│   ├── _app.js
│   └── admin/              ← โฟลเดอร์ใหม่
│       └── products.js     ← ไฟล์ที่กำลังสร้าง
├── package.json
└── node_modules/