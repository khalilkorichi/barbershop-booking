import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Scissors, LogIn, Eye, EyeOff } from 'lucide-react';
import { loginSchema } from '../../utils/validators';
import useAuthStore from '../../store/authStore';
import Button from '../../components/ui/Button';

const LoginPage = () => {
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data) => {
    setLoading(true);
    setError('');
    try {
      await login(data);
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'اسم المستخدم أو كلمة المرور خاطئة');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg-dark flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="glass rounded-2xl p-8">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center">
              <Scissors className="w-8 h-8 text-bg-dark" />
            </div>
            <h1 className="text-2xl font-black text-text-primary">لوحة التحكم</h1>
            <p className="text-text-secondary text-sm mt-1">سجل دخولك للمتابعة</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1.5">اسم المستخدم</label>
              <input
                {...register('username')}
                placeholder="admin"
                className="w-full bg-bg-dark border border-border rounded-xl py-3 px-4 text-text-primary placeholder-text-muted focus:border-primary focus:ring-1 focus:ring-primary/30 outline-none transition-all"
              />
              {errors.username && <p className="text-danger text-xs mt-1">{errors.username.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1.5">كلمة المرور</label>
              <div className="relative">
                <input
                  {...register('password')}
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••"
                  className="w-full bg-bg-dark border border-border rounded-xl py-3 px-4 pl-12 text-text-primary placeholder-text-muted focus:border-primary focus:ring-1 focus:ring-primary/30 outline-none transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-secondary cursor-pointer bg-transparent border-none"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && <p className="text-danger text-xs mt-1">{errors.password.message}</p>}
            </div>

            {error && (
              <div className="bg-danger/10 border border-danger/20 rounded-xl p-3 text-danger text-sm text-center">
                {error}
              </div>
            )}

            <Button type="submit" variant="primary" size="lg" loading={loading} icon={<LogIn className="w-4 h-4" />} className="w-full">
              تسجيل الدخول
            </Button>
          </form>
        </div>

        <button onClick={() => navigate('/')} className="mt-4 text-text-muted hover:text-text-secondary text-sm text-center w-full cursor-pointer bg-transparent border-none transition-colors">
          ← العودة للصفحة الرئيسية
        </button>
      </motion.div>
    </div>
  );
};

export default LoginPage;
