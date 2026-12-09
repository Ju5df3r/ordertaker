import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { staffService } from '../../services/staffService';
import { useAuthStore } from '../../store/authStore';
import { Bike, Search, Phone, Star, ToggleLeft, Trash2, ClipboardList, CheckCircle2 } from 'lucide-react';

export default function Riders() {
  const queryClient = useQueryClient();
  const { token } = useAuthStore();
  const { data, isLoading } = useQuery({
    queryKey: ['riders'],
    queryFn: () => staffService.list('rider'),
    staleTime: 0,
  });

  const riders: any[] = Array.isArray(data?.data) ? data.data : [];
  const [query, setQuery] = useState('');
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [form, setForm] = useState({
    email: '',
    password: '',
    first_name: '',
    last_name: '',
    phone: '',
  });

  const createMutation = useMutation({
    mutationFn: (payload: any) => staffService.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['riders'] });
      setForm({ email: '', password: '', first_name: '', last_name: '', phone: '' });
    },
  });

  const updateMutation = useMutation({
    mutationFn: (payload: any) => staffService.update(payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['riders'] }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => staffService.remove(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['riders'] }),
  });

  const filteredRiders = riders.filter((rider) => {
    const term = query.trim().toLowerCase();
    if (!term) return true;
    return (
      (rider.first_name || '').toLowerCase().includes(term) ||
      (rider.last_name || '').toLowerCase().includes(term) ||
      (rider.email || '').toLowerCase().includes(term) ||
      (rider.phone || '').toLowerCase().includes(term)
    );
  });

  const onlineCount = riders.filter((rider) => Number(rider.is_online) === 1).length;
  const activeCount = riders.filter((rider) => rider.status !== 'suspended' && rider.status !== 'fired' && Number(rider.is_active) === 1).length;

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
        role: 'rider',
        email: staff.email,
        first_name: staff.first_name,
        last_name: staff.last_name,
        phone: staff.phone,
        is_active: nextStatus === 'active' ? 1 : 0,
        status: nextStatus,
        resume_file: staff.resume_file ?? null,
        resume_name: staff.resume_name ?? null,
      });
      queryClient.invalidateQueries({ queryKey: ['riders'] });
    } catch (error) {
      console.error('Failed to update rider status', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.email || !form.password || !form.first_name || !form.last_name || !form.phone) return;

    try {
      const createdResponse = await createMutation.mutateAsync({ ...form, role: 'rider' });
      const createdUser = createdResponse?.data?.data ?? createdResponse?.data ?? null;
      const userId = createdUser?.user_id ?? createdUser?.id ?? null;

      if (resumeFile && userId) {
        const uploadData = new FormData();
        uploadData.append('resume', resumeFile);
        uploadData.append('user_id', String(userId));
        uploadData.append('role', 'rider');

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
          role: 'rider',
          email: form.email,
          first_name: form.first_name,
          last_name: form.last_name,
          phone: form.phone,
          is_active: 1,
          resume_file: uploadResult?.data?.path ?? null,
          resume_name: uploadResult?.data?.name ?? resumeFile.name,
        });
      }

      setForm({ email: '', password: '', first_name: '', last_name: '', phone: '' });
      setResumeFile(null);
      queryClient.invalidateQueries({ queryKey: ['riders'] });
    } catch (error: any) {
      console.error('Failed to create rider', error);
    }
  };

  return (
    <div className="admin-product-shell">
      <div className="admin-product-header">
        <div>
          <p className="admin-kicker">Delivery</p>
          <h2>Riders</h2>
        </div>
        <div className="rounded-full bg-stone-900 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.24em] text-stone-100 shadow-sm" style={{ cursor: 'default' }}>
          {riders.length} RIDERS
        </div>
      </div>

      <div className="admin-stats-grid">
        <div className="admin-stat-card">
          <div className="icon-wrap amber"><Bike className="h-5 w-5" /></div>
          <div>
            <span>Total riders</span>
            <strong>{riders.length}</strong>
          </div>
        </div>
        <div className="admin-stat-card">
          <div className="icon-wrap emerald"><CheckCircle2 className="h-5 w-5" /></div>
          <div>
            <span>Online</span>
            <strong>{onlineCount}</strong>
          </div>
        </div>
        <div className="admin-stat-card">
          <div className="icon-wrap violet"><ClipboardList className="h-5 w-5" /></div>
          <div>
            <span>Active</span>
            <strong>{activeCount}</strong>
          </div>
        </div>
      </div>

      <div className="admin-categories-layout">
        <section className="admin-categories-panel">
          <div className="admin-toolbar">
            <div className="search-wrap">
              <Search className="h-4 w-4" />
              <input
                type="text"
                placeholder="Search rider"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>
          </div>

          <div className="admin-category-list">
            {isLoading ? (
              Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="admin-category-card loading-card">
                  <div className="skeleton image small" />
                  <div className="skeleton line" />
                  <div className="skeleton line short" />
                </div>
              ))
            ) : filteredRiders.length > 0 ? (
              filteredRiders.map((rider: any) => {
                const isOnline = Number(rider.is_online) === 1;
                const isActive = Number(rider.is_active) === 1;

                return (
                  <article key={rider.user_id} className="admin-category-card rider-card">
                    <div className="rider-avatar">
                      {(rider.first_name || 'R').charAt(0).toUpperCase()}{(rider.last_name || 'D').charAt(0).toUpperCase()}
                    </div>

                    <div className="category-details">
                      <div className="category-header-row">
                        <h3>{rider.first_name} {rider.last_name}</h3>
                        <span className={`category-badge ${rider.status === 'fired' || rider.status === 'suspended' ? 'offline' : isOnline ? 'online' : 'offline'}`}>
                          {rider.status === 'fired' ? 'Fired' : rider.status === 'suspended' ? 'Suspended' : isOnline ? 'Online' : 'Offline'}
                        </span>
                      </div>

                      <div className="rider-meta-list">
                        <span><Phone className="h-3.5 w-3.5" /> {rider.phone || 'No phone'}</span>
                        <span><Star className="h-3.5 w-3.5" /> {isOnline ? 'Available' : 'Busy'}</span>
                      </div>

                      <p>{rider.email}</p>

                      <div className="category-footer-row">
                        <span className={`category-status ${rider.status === 'fired' ? 'inactive' : rider.status === 'suspended' ? 'inactive' : 'active'}`}>
                          {rider.status === 'fired' ? 'Fired' : rider.status === 'suspended' ? 'Suspended' : isActive ? 'Active' : 'Inactive'}
                        </span>

                        <div className="admin-card-actions">
                          <button
                            className="admin-action-btn"
                            type="button"
                            onClick={() => {
                              const resumeUrl = buildResumeUrl(rider.resume_file);
                              if (resumeUrl) {
                                window.open(resumeUrl, '_blank', 'noopener,noreferrer');
                              }
                            }}
                            disabled={!rider.resume_file}
                            style={{ opacity: rider.resume_file ? 1 : 0.45, cursor: rider.resume_file ? 'pointer' : 'not-allowed' }}
                          >
                            <ToggleLeft className="h-3.5 w-3.5" />
                            View Resume
                          </button>
                          <button
                            className="admin-action-btn"
                            type="button"
                            onClick={() => handleStatusChange(rider, rider.status === 'suspended' || rider.status === 'fired' ? 'active' : 'suspended')}
                          >
                            {rider.status === 'suspended' || rider.status === 'fired' ? 'Reactivate' : 'Suspend'}
                          </button>
                          <button
                            className="admin-action-btn danger"
                            type="button"
                            onClick={() => handleStatusChange(rider, 'fired')}
                          >
                            Fire
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })
            ) : (
              <div className="empty-state">
                <Bike className="h-12 w-12" />
                <h3>No riders found</h3>
                <p>Try another search or create a rider from the form.</p>
              </div>
            )}
          </div>
        </section>

        <aside className="rounded-[20px] border border-stone-200 bg-[#f3f1ee] p-5 shadow-sm">
          <div className="mb-5">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-stone-500">Create</p>
            <h3 className="mt-2 text-4xl font-black tracking-[-0.04em] text-stone-900">Add rider</h3>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <label className="block text-sm font-semibold text-stone-700">
                <span className="mb-2 block">Email</span>
                <input
                  type="email"
                  value={form.email}
                  onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                  placeholder="rider@coffeelang.com"
                  required
                  className="w-full rounded-xl border border-stone-300 bg-[#f8f5f1] px-3 py-3 text-base text-stone-800 placeholder:text-stone-400 focus:border-stone-400 focus:outline-none"
                />
              </label>

              <label className="block text-sm font-semibold text-stone-700">
                <span className="mb-2 block">Password</span>
                <input
                  type="password"
                  value={form.password}
                  onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
                  placeholder="Password"
                  required
                  className="w-full rounded-xl border border-stone-300 bg-[#f8f5f1] px-3 py-3 text-base text-stone-800 placeholder:text-stone-400 focus:border-stone-400 focus:outline-none"
                />
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="block text-sm font-semibold text-stone-700">
                <span className="mb-2 block">First name</span>
                <input
                  value={form.first_name}
                  onChange={(event) => setForm((current) => ({ ...current, first_name: event.target.value }))}
                  placeholder="Juan"
                  required
                  className="w-full rounded-xl border border-stone-300 bg-[#f8f5f1] px-3 py-3 text-base text-stone-800 placeholder:text-stone-400 focus:border-stone-400 focus:outline-none"
                />
              </label>

              <label className="block text-sm font-semibold text-stone-700">
                <span className="mb-2 block">Last name</span>
                <input
                  value={form.last_name}
                  onChange={(event) => setForm((current) => ({ ...current, last_name: event.target.value }))}
                  placeholder="Dela Cruz"
                  required
                  className="w-full rounded-xl border border-stone-300 bg-[#f8f5f1] px-3 py-3 text-base text-stone-800 placeholder:text-stone-400 focus:border-stone-400 focus:outline-none"
                />
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="block text-sm font-semibold text-stone-700 md:col-span-2">
                <span className="mb-2 block">Phone</span>
                <input
                  value={form.phone}
                  onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))}
                  placeholder="0917-123-4567"
                  required
                  className="w-full rounded-xl border border-stone-300 bg-[#f8f5f1] px-3 py-3 text-base text-stone-800 placeholder:text-stone-400 focus:border-stone-400 focus:outline-none"
                />
              </label>
            </div>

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
              disabled={createMutation.isPending}
              className="mt-2 w-full rounded-xl bg-[#f4b359] px-4 py-3 text-base font-bold text-stone-900 transition hover:bg-[#efab42] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {createMutation.isPending ? 'Saving...' : 'Save rider'}
            </button>
          </form>
        </aside>
      </div>
    </div>
  );
}
