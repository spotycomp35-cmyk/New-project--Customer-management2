import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [customers, setCustomers] = useState([]);
  const [nextId, setNextId] = useState(1);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });

  // تحميل البيانات عند بدء التطبيق
  useEffect(() => {
    fetchCustomers();
  }, []);

  // تحميل العملاء من localStorage أو إنشاء بيانات افتراضية
  const fetchCustomers = () => {
    try {
      const storedData = localStorage.getItem('crm-customers');
      
      if (storedData) {
        const parsedCustomers = JSON.parse(storedData);
        setCustomers(parsedCustomers);
        if (parsedCustomers.length > 0) {
          setNextId(Math.max(...parsedCustomers.map(c => c.id)) + 1);
        }
      } else {
        // بيانات افتراضية للاختبار
        const defaultCustomers = [
          { id: 1, name: 'أحمد محمد', email: 'ahmed@example.com', phone: '0501234567' },
          { id: 2, name: 'فاطمة علي', email: 'fatima@example.com', phone: '0507654321' }
        ];
        setCustomers(defaultCustomers);
        setNextId(3);
        localStorage.setItem('crm-customers', JSON.stringify(defaultCustomers));
      }
    } catch (error) {
      console.error('خطأ في تحميل البيانات:', error);
      setCustomers([]);
      setNextId(1);
    }
  };

  // حفظ العملاء في localStorage
  const saveCustomers = (updatedCustomers) => {
    localStorage.setItem('crm-customers', JSON.stringify(updatedCustomers));
    setCustomers(updatedCustomers);
  };

  // إضافة عميل جديد
  const addCustomer = () => {
    if (!formData.name || !formData.email || !formData.phone) {
      alert('يرجى ملء جميع الحقول');
      return;
    }

    const newCustomer = {
      id: nextId,
      ...formData
    };

    const updatedCustomers = [...customers, newCustomer];
    saveCustomers(updatedCustomers);
    setNextId(nextId + 1);
    resetForm();
  };

  // تحديث عميل موجود
  const updateCustomer = () => {
    if (!formData.name || !formData.email || !formData.phone) {
      alert('يرجى ملء جميع الحقول');
      return;
    }

    const updatedCustomers = customers.map(customer =>
      customer.id === editingCustomer.id ? { ...editingCustomer, ...formData } : customer
    );

    saveCustomers(updatedCustomers);
    resetForm();
  };

  // حذف عميل
  const deleteCustomer = (id) => {
    if (window.confirm('هل أنت متأكد من حذف هذا العميل؟')) {
      const updatedCustomers = customers.filter(customer => customer.id !== id);
      saveCustomers(updatedCustomers);
    }
  };

  // تعديل عميل
  const editCustomer = (customer) => {
    setEditingCustomer(customer);
    setFormData({
      name: customer.name,
      email: customer.email,
      phone: customer.phone
    });
  };

  // إعادة تعيين النموذج
  const resetForm = () => {
    setFormData({ name: '', email: '', phone: '' });
    setEditingCustomer(null);
  };

  // إرسال النموذج
  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingCustomer) {
      updateCustomer();
    } else {
      addCustomer();
    }
  };

  return (
    <div className="container">
      <h1>نظام إدارة العملاء</h1>

      <div className="form-section">
        <h2>{editingCustomer ? 'تعديل العميل' : 'إضافة عميل جديد'}</h2>
        <form onSubmit={handleSubmit}>
          <label htmlFor="name">الاسم:</label>
          <input
            type="text"
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            required
          />
          
          <label htmlFor="email">البريد الإلكتروني:</label>
          <input
            type="email"
            id="email"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required
          />
          
          <label htmlFor="phone">رقم الهاتف:</label>
          <input
            type="tel"
            id="phone"
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
            required
          />
          
          <button type="submit">
            {editingCustomer ? 'حفظ التغييرات' : 'إضافة عميل'}
          </button>
          {editingCustomer && (
            <button type="button" onClick={resetForm}>
              إلغاء
            </button>
          )}
        </form>
      </div>

      <div className="table-section">
        <h2>قائمة العملاء</h2>
        <table>
          <thead>
            <tr>
              <th>الاسم</th>
              <th>البريد الإلكتروني</th>
              <th>رقم الهاتف</th>
              <th>الإجراءات</th>
            </tr>
          </thead>
          <tbody>
            {customers.map(customer => (
              <tr key={customer.id}>
                <td>{customer.name}</td>
                <td>{customer.email}</td>
                <td>{customer.phone}</td>
                <td>
                  <button 
                    className="edit-btn" 
                    onClick={() => editCustomer(customer)}
                  >
                    تعديل
                  </button>
                  <button 
                    className="delete-btn" 
                    onClick={() => deleteCustomer(customer.id)}
                  >
                    حذف
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App
