import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Users, BadgeCheck, Mail, Phone, Shield, Plus, Trash2, Save, UserPlus } from 'lucide-react';
import { staffService } from '../../services/staffService';
import { useAuthStore } from '../../store/authStore';

export default function Employees() {
  const queryClient = useQueryClient();
  const { token, user } = useAuthStore();
  const { data, isLoading } = useQuery({ queryKey: ['employees'], queryFn: () => staffService.list('cashier'), staleTime: 0 });
  const [form, setForm] = useState({ email: '', password: '', first_name: '', last_name: '', phone: '' });
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  const createMutation = useMutation({ 
    mutationFn: (payload: any) => staffService.create(payload), 
    onSuccess: () => {
      queryClient.invalidateQueries(['employees']);
      setErrorMessage('');
    },
    onError: (error: any) => {
      setErrorMessage(error?.response?.data?.message || error?.message || 'Failed to create employee');
    }
  });

  const updateMutation = useMutation({ mutationFn: (payload: any) => staffService.update(payload), onSuccess: () => queryClient.invalidateQueries(['employees']) });

  const deleteMutation = useMutation({ mutationFn: (id: any) => staffService.remove(id), onSuccess: () => queryClient.invalidateQueries(['employees']) });

  const buildResumeUrl = (resumeFile?: string) => {
    if (!resumeFile) return null;
    if (resumeFile.startsWith('http')) return resumeFile;

    const normalized = resumeFile.trim().replace(/\\/g, '/');
    const fileName = normalized.split('/').pop() || normalized;
    return `${window.location.origin}/api/resume.php?file=${encodeURIComponent(fileName)}`;
  };

  const handleStatusChange = async (staff: any, nextStatus: 'active' | 'suspended' | 'fired') => {
    try {
      await staffService.update({
        user_id: staff.user_id,
        role: 'cashier',
        email: staff.email,
        first_name: staff.first_name,
        last_name: staff.last_name,
        phone: staff.phone,
        branch_id: staff.branch_id ?? user?.branch_id,
        is_active: nextStatus === 'active' ? 1 : 0,
        status: nextStatus,
        resume_file: staff.resume_file ?? null,
        resume_name: staff.resume_name ?? null,
      });
      queryClient.invalidateQueries({ queryKey: ['employees'] });
    } catch (error) {
      console.error('Failed to update employee status', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.email || !form.password || !form.first_name) return;

    if (resumeFile) {
      const ext = resumeFile.name.split('.').pop()?.toLowerCase();
      if (!ext || !['pdf', 'doc', 'docx'].includes(ext)) {
        return;
      }
    }

    try {
      const createdResponse = await createMutation.mutateAsync({ 
        ...form, 
        role: 'cashier',
        branch_id: user?.branch_id 
      });
      const createdUser = createdResponse?.data?.data ?? createdResponse?.data ?? null;
      const userId = createdUser?.user_id ?? createdUser?.id ?? null;

      if (resumeFile && userId) {
        const uploadData = new FormData();
        uploadData.append('resume', resumeFile);
        uploadData.append('user_id', String(userId));
        uploadData.append('role', 'cashier');

        const uploadResponse = await fetch('/api/resume-upload.php', {
          method: 'POST',
          headers: {
            Authorization: token ? `Bearer ${token}` : '',
          },
          body: uploadData,
        });

        const uploadResult = await uploadResponse.json();
        if (!uploadResponse.ok || !uploadResult?.success) {
          throw new Error(uploadResult?.message || 'Resume upload failed');
        }

        await staffService.update({
          user_id: userId,
          role: 'cashier',
          email: form.email,
          first_name: form.first_name,
          last_name: form.last_name,
          phone: form.phone,
          branch_id: user?.branch_id,
          is_active: 1,
          resume_file: uploadResult?.data?.path ?? null,
          resume_name: uploadResult?.data?.name ?? resumeFile.name,
        });
      }

      setForm({ email: '', password: '', first_name: '', last_name: '', phone: '' });
      setResumeFile(null);
      queryClient.invalidateQueries({ queryKey: ['employees'] });
    } catch (error: any) {
      console.error('Failed to create employee', error);
      setErrorMessage(error?.response?.data?.message || error?.message || 'Failed to create employee');
    }
  };

  const employees = Array.isArray(data?.data) ? data.data : [];

  if (isLoading) return <div className="panel-surface p-6 text-stone-700">Loading employees...</div>;

  return (
    <div className="admin-product-shell">
      <div className="admin-product-header">
        <div>
          <p className="admin-kicker">Team</p>
          <h2>Employees</h2>
        </div>
        <div className="flex items-center gap-3">
          <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-stone-200">
            {employees.length} staff
          </div>
        </div>
      </div>

      <div className="admin-stats-grid">
        <div className="admin-stat-card">
          <div className="icon-wrap amber"><Users className="h-5 w-5" /></div>
          <div>
            <span>Total staff</span>
            <strong>{employees.length}</strong>
          </div>
        </div>
        <div className="admin-stat-card">
          <div className="icon-wrap emerald"><BadgeCheck className="h-5 w-5" /></div>
          <div>
            <span>Active</span>
            <strong>{employees.filter((c: any) => c.status !== 'suspended' && c.status !== 'fired' && c.is_active !== false).length}</strong>
          </div>
        </div>
        <div className="admin-stat-card">
          <div className="icon-wrap violet"><Shield className="h-5 w-5" /></div>
          <div>
            <span>Role</span>
            <strong>Cashier</strong>
          </div>
        </div>
      </div>

      <div className="admin-categories-layout">
        <section className="admin-categories-panel">
          <div className="admin-category-list">
            {employees.map((c: any) => (
              <article key={c.user_id} className="admin-category-card employee-card">
                <div className="employee-avatar" aria-label={c.first_name}>{(c.first_name || 'E').charAt(0)}{(c.last_name || 'A').charAt(0)}</div>

                <div className="category-details">
                  <div className="category-header-row">
                    <h3>{c.first_name} {c.last_name}</h3>
                    <span className={`category-badge ${c.status === 'fired' || c.status === 'suspended' ? 'offline' : c.is_active !== false ? 'online' : 'offline'}`}>
                      {c.status === 'fired' ? 'Fired' : c.status === 'suspended' ? 'Suspended' : c.is_active !== false ? 'Active' : 'Offline'}
                    </span>
                  </div>

                  <p className="employee-meta-row">
                    <Mail className="h-3.5 w-3.5" />
                    {c.email}
                  </p>
                  <p className="employee-meta-row">
                    <Phone className="h-3.5 w-3.5" />
                    {c.phone || 'No phone number'}
                  </p>

                  <div className="category-footer-row">
                    <span className={`category-status ${c.status === 'fired' ? 'inactive' : c.status === 'suspended' ? 'inactive' : 'active'}`}>
                      {c.status === 'fired' ? 'Fired' : c.status === 'suspended' ? 'Suspended' : 'Active'}
                    </span>
                    <div className="admin-card-actions">
                      <button
                        className="admin-action-btn"
                        type="button"
                        onClick={() => {
                          const resumeUrl = buildResumeUrl(c.resume_file);
                          if (resumeUrl) {
                            window.open(resumeUrl, '_blank', 'noopener,noreferrer');
                          }
                        }}
                        disabled={!c.resume_file}
                        style={{ opacity: c.resume_file ? 1 : 0.45, cursor: c.resume_file ? 'pointer' : 'not-allowed' }}
                      >
                        <Save className="h-3.5 w-3.5" />
                        View Resume
                      </button>
                      <button
                        className="admin-action-btn"
                        type="button"
                        onClick={() => handleStatusChange(c, c.status === 'suspended' || c.status === 'fired' ? 'active' : 'suspended')}
                      >
                        {c.status === 'suspended' || c.status === 'fired' ? 'Reactivate' : 'Suspend'}
                      </button>
                      <button
                        className="admin-action-btn danger"
                        type="button"
                        onClick={() => handleStatusChange(c, 'fired')}
                      >
                        Fire
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside className="rounded-[20px] border border-stone-200 bg-[#f3f1ee] p-5 shadow-sm">
          <div className="mb-5">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-stone-500">Create</p>
            <h3 className="mt-2 text-4xl font-black tracking-[-0.04em] text-stone-900">Add employee</h3>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <label className="block text-sm font-semibold text-stone-700">
                <span className="mb-2 block">Email</span>
                <input
                  className="w-full rounded-xl border border-stone-300 bg-[#f8f5f1] px-3 py-3 text-base text-stone-800 placeholder:text-stone-400 focus:border-stone-400 focus:outline-none"
                  placeholder="Email"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                />
              </label>

              <label className="block text-sm font-semibold text-stone-700">
                <span className="mb-2 block">Password</span>
                <input
                  className="w-full rounded-xl border border-stone-300 bg-[#f8f5f1] px-3 py-3 text-base text-stone-800 placeholder:text-stone-400 focus:border-stone-400 focus:outline-none"
                  type="password"
                  placeholder="Password"
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                />
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="block text-sm font-semibold text-stone-700">
                <span className="mb-2 block">First name</span>
                <input
                  className="w-full rounded-xl border border-stone-300 bg-[#f8f5f1] px-3 py-3 text-base text-stone-800 placeholder:text-stone-400 focus:border-stone-400 focus:outline-none"
                  placeholder="First name"
                  value={form.first_name}
                  onChange={e => setForm({ ...form, first_name: e.target.value })}
                />
              </label>

              <label className="block text-sm font-semibold text-stone-700">
                <span className="mb-2 block">Last name</span>
                <input
                  className="w-full rounded-xl border border-stone-300 bg-[#f8f5f1] px-3 py-3 text-base text-stone-800 placeholder:text-stone-400 focus:border-stone-400 focus:outline-none"
                  placeholder="Last name"
                  value={form.last_name}
                  onChange={e => setForm({ ...form, last_name: e.target.value })}
                />
              </label>
            </div>

            <label className="block text-sm font-semibold text-stone-700">
              <span className="mb-2 block">Phone</span>
              <input
                className="w-full rounded-xl border border-stone-300 bg-[#f8f5f1] px-3 py-3 text-base text-stone-800 placeholder:text-stone-400 focus:border-stone-400 focus:outline-none"
                placeholder="Phone"
                value={form.phone}
                onChange={e => setForm({ ...form, phone: e.target.value })}
              />
            </label>

            <label className="block text-sm font-semibold text-stone-700">
              <span className="mb-2 block">Resume</span>
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={(event) => setResumeFile(event.target.files?.[0] ?? null)}
                className="block w-full rounded-xl border border-dashed border-stone-300 bg-[#f8f5f1] px-3 py-3 text-sm text-stone-700 file:mr-3 file:rounded-lg file:border-0 file:bg-stone-200 file:px-3 file:py-2 file:text-xs file:font-bold file:uppercase file:tracking-[0.18em] file:text-stone-700"
              />
            </label>

            <button
              type="submit"
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#f4b359] px-4 py-3 text-base font-bold text-stone-900 transition hover:bg-[#efab42] disabled:cursor-not-allowed disabled:opacity-70"
              disabled={createMutation.isPending}
            >
              <UserPlus className="h-4 w-4" />
              {createMutation.isPending ? 'Creating...' : 'Create employee'}
            </button>
          </form>

          {errorMessage && <div className="mt-3 text-sm text-red-600">{errorMessage}</div>}
          {createMutation.isSuccess && <div className="mt-3 text-sm text-green-600">Employee created successfully</div>}
        </aside>
      </div>
    </div>
  );
}
