import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { Link, useNavigate } from 'react-router-dom';
import { getErrorMessage } from '../../api/client.js';
import { foodApi } from '../../api/services.js';
import FoodForm from './FoodForm.jsx';

export default function AddFood() {
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  const save = async (formData) => {
    setSaving(true);
    try {
      const res = await foodApi.create(formData);
      toast.success(res.message);
      navigate('/admin/foods');
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <Link to="/admin/foods" className="btn-ghost -ml-2">
        <ArrowLeft className="h-4 w-4" /> Back to food items
      </Link>
      <div>
        <h1 className="text-2xl font-bold">Add food item</h1>
        <p className="mt-1 text-sm text-ink-500">Enter the name, category, and price. Other details are optional.</p>
      </div>
      <div className="card p-5 sm:p-6">
        <FoodForm onSubmit={save} saving={saving} />
      </div>
    </div>
  );
}
