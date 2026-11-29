'use client';

import React, { useState, useEffect } from 'react';
import { UserCheck, Check, Users, Plus, Trash2, UserPlus, Sparkles } from 'lucide-react';
import { TeamMember } from '@/types';
import {
  ContributorItem,
  parseAuthorStringToItems,
  serializeItemsToAuthorString,
  isMemberInAuthorString
} from '@/utils/authorParser';

interface MultiAuthorPickerProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  teamMembers: TeamMember[];
  roleValue?: string;
  onRoleChange?: (role: string) => void;
  placeholder?: string;
  helperText?: string;
}

const COMMON_ROLES = [
  'نویسنده',
  'تدوین و ادیت',
  'سناریو',
  'گوینده',
  'پژوهشگر',
  'کارگردان',
  'طراح گرافیک',
  'کارشناس'
];

export const MultiAuthorPicker: React.FC<MultiAuthorPickerProps> = ({
  label = 'عوامل و همکاران:',
  value,
  onChange,
  teamMembers,
  helperText = 'امکان انتخاب بیش از ۵ نفر و تعیین دقیق نقش هر نفر در مقابل نامش'
}) => {
  const [items, setItems] = useState<ContributorItem[]>([]);
  const [customName, setCustomName] = useState('');
  const [customRole, setCustomRole] = useState('');
  const [showAddCustom, setShowAddCustom] = useState(false);

  // Sync state from incoming `value` prop
  useEffect(() => {
    const parsed = parseAuthorStringToItems(value, teamMembers);
    setItems(parsed);
  }, [value, teamMembers]);

  const updateItems = (newItems: ContributorItem[]) => {
    setItems(newItems);
    const serialized = serializeItemsToAuthorString(newItems);
    onChange(serialized);
  };

  const handleToggleMember = (member: TeamMember) => {
    const isSelected = isMemberInAuthorString(value, member.name_fa);
    if (isSelected) {
      // Remove
      const filtered = items.filter(
        (it) => it.name.trim().toLowerCase() !== member.name_fa.trim().toLowerCase()
      );
      updateItems(filtered);
    } else {
      // Add
      const newItem: ContributorItem = {
        id: member.id,
        name: member.name_fa,
        role: member.role_fa || 'همکار',
        avatar: member.avatar_url || ''
      };
      updateItems([...items, newItem]);
    }
  };

  const handleRoleChange = (index: number, newRole: string) => {
    const next = [...items];
    next[index] = { ...next[index], role: newRole };
    updateItems(next);
  };

  const handleRemoveItem = (index: number) => {
    const next = items.filter((_, i) => i !== index);
    updateItems(next);
  };

  const handleAddCustomPerson = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleanN = customName.replace(/^[@#\s]+/, '').trim();
    if (!cleanN) return;

    const matched = teamMembers.find(
      (m) => m.name_fa.trim().toLowerCase() === cleanN.toLowerCase()
    );

    const newItem: ContributorItem = {
      id: matched?.id || `custom-${Date.now()}`,
      name: cleanN,
      role: customRole.trim() || matched?.role_fa || 'همکار',
      avatar: matched?.avatar_url || ''
    };

    updateItems([...items, newItem]);
    setCustomName('');
    setCustomRole('');
    setShowAddCustom(false);
  };

  const handleClearAll = () => {
    updateItems([]);
  };

  return (
    <div className="space-y-3 p-3.5 rounded-2xl bg-[var(--bg-color)] border border-[var(--card-border)]">
      {/* Top Header Label & Actions */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <label className="block font-bold text-[var(--text-primary)] text-xs flex items-center gap-1.5">
          <Users className="w-4 h-4 text-[#1B889A]" />
          <span>{label}</span>
          {items.length > 0 && (
            <span className="px-2.5 py-0.5 rounded-full bg-[#1B889A] text-white text-[11px] font-extrabold shadow-xs">
              {items.length} نفر اضافه شده
            </span>
          )}
        </label>

        <div className="flex items-center gap-2">
          {items.length > 0 && (
            <button
              type="button"
              onClick={handleClearAll}
              className="text-[11px] text-[var(--text-secondary)] hover:text-red-500 font-bold transition-colors"
              title="پاک کردن همه افراد"
            >
              پاک کردن همه
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowAddCustom(!showAddCustom)}
            className="text-[11px] font-bold text-[#1B889A] hover:underline flex items-center gap-1 bg-[#1B889A]/10 px-2.5 py-1 rounded-xl border border-[#1B889A]/30 transition-all active:scale-95 shadow-xs"
          >
            <UserPlus className="w-3.5 h-3.5 text-[#1B889A]" />
            <span>+ افزودن فرد خارج از تیم</span>
          </button>
        </div>
      </div>

      {/* QUICK SELECTION CHIPS FOR TEAM MEMBERS */}
      {teamMembers && teamMembers.length > 0 && (
        <div className="space-y-1.5">
          <div className="text-[11px] font-bold text-[var(--text-secondary)]">
            انتخاب سریع از اعضای تیم (با کلیک اضافه یا حذف می‌شود):
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {teamMembers.map((member) => {
              const selected = items.some(
                (it) => it.name.trim().toLowerCase() === member.name_fa.trim().toLowerCase()
              );
              return (
                <button
                  key={member.id}
                  type="button"
                  onClick={() => handleToggleMember(member)}
                  className={`px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 border shadow-xs active:scale-95 ${
                    selected
                      ? 'bg-[#1B889A] text-white border-[#1B889A] shadow-md ring-2 ring-[#1B889A]/30'
                      : 'bg-[var(--card-bg)] text-[var(--text-secondary)] border-[var(--card-border)] hover:border-[#1B889A] hover:text-[var(--text-primary)]'
                  }`}
                  title={selected ? `حذف ${member.name_fa}` : `اضافه کردن ${member.name_fa}`}
                >
                  {selected ? (
                    <Check className="w-3.5 h-3.5 text-white shrink-0" />
                  ) : member.avatar_url && !member.avatar_url.includes('unsplash.com') ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={member.avatar_url} alt="" className="w-4 h-4 rounded-full object-cover shrink-0" />
                  ) : (
                    <span className="w-4 h-4 rounded-full bg-[#1B889A]/20 text-[#1B889A] flex items-center justify-center text-[10px] font-bold shrink-0">
                      @
                    </span>
                  )}
                  <span>@{member.name_fa}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* CUSTOM PERSON ADD FORM (COLLAPSIBLE) */}
      {showAddCustom && (
        <div className="p-3 rounded-xl bg-[var(--card-bg)] border border-[#1B889A]/40 space-y-2.5 animate-in fade-in duration-150">
          <div className="text-xs font-bold text-[#1B889A] flex items-center gap-1.5">
            <UserPlus className="w-4 h-4" />
            <span>افزودن همکار یا فرد جدید:</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <input
              type="text"
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              placeholder="نام و نام خانوادگی فرد..."
              className="w-full p-2 bg-[var(--bg-color)] border border-[var(--card-border)] rounded-xl text-xs font-serif-persian text-[var(--text-primary)]"
            />
            <input
              type="text"
              value={customRole}
              onChange={(e) => setCustomRole(e.target.value)}
              placeholder="نقش در این اثر (مثلاً: ادیت ویدیو، سناریو، گوینده...)"
              className="w-full p-2 bg-[var(--bg-color)] border border-[var(--card-border)] rounded-xl text-xs font-serif-persian text-[var(--text-primary)]"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAddCustom(false)}
              className="px-3 py-1.5 rounded-lg border border-[var(--card-border)] text-xs text-[var(--text-secondary)]"
            >
              انصراف
            </button>
            <button
              type="button"
              onClick={() => handleAddCustomPerson()}
              disabled={!customName.trim()}
              className="px-4 py-1.5 rounded-lg bg-[#1B889A] hover:bg-[#156d7b] disabled:opacity-50 text-white font-bold text-xs flex items-center gap-1 shadow-sm transition-all"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>افزودن به لیست عوامل</span>
            </button>
          </div>
        </div>
      )}

      {/* LIST OF ADDED CONTRIBUTORS WITH THEIR SPECIFIC ROLES */}
      {items.length > 0 ? (
        <div className="space-y-2 pt-1">
          <div className="text-[11px] font-bold text-[var(--text-secondary)]">
            لیست افراد انتخاب‌شده و مشخص کردن نقش هر نفر:
          </div>

          <div className="space-y-2 max-h-72 overflow-y-auto p-0.5">
            {items.map((item, index) => (
              <div
                key={`${item.name}-${index}`}
                className="p-2.5 rounded-xl bg-[var(--card-bg)] border border-[var(--card-border)] hover:border-[#1B889A]/50 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 shadow-xs"
              >
                {/* Person Name & Number Badge */}
                <div className="flex items-center gap-2 min-w-[150px] shrink-0">
                  <span className="w-5 h-5 rounded-full bg-[#1B889A]/15 text-[#1B889A] text-[10px] font-bold flex items-center justify-center shrink-0">
                    {index + 1}
                  </span>
                  {item.avatar && !item.avatar.includes('unsplash.com') ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={item.avatar} alt="" className="w-6 h-6 rounded-full object-cover shrink-0 border border-[#1B889A]" />
                  ) : (
                    <div className="w-6 h-6 rounded-full bg-[#1B889A] text-white flex items-center justify-center text-[10px] font-bold shrink-0">
                      {item.name.charAt(0)}
                    </div>
                  )}
                  <strong className="text-xs font-bold text-[var(--text-primary)] truncate font-serif-persian">
                    @{item.name}
                  </strong>
                </div>

                {/* Role Input Field In Front Of Name */}
                <div className="flex-1 flex items-center gap-1.5 min-w-0">
                  <input
                    type="text"
                    value={item.role}
                    onChange={(e) => handleRoleChange(index, e.target.value)}
                    placeholder="نقش در این اثر (مثلاً: ادیتور، سناریونویس، گوینده...)"
                    className="w-full p-2 bg-[var(--bg-color)] border border-[var(--card-border)] focus:border-[#1B889A] rounded-xl text-xs font-serif-persian text-[var(--text-primary)]"
                  />

                  {/* Remove Button */}
                  <button
                    type="button"
                    onClick={() => handleRemoveItem(index)}
                    className="p-2 rounded-xl text-[var(--text-secondary)] hover:text-red-500 hover:bg-red-500/10 transition-colors shrink-0"
                    title={`حذف ${item.name}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Role Fill Pills */}
          <div className="flex flex-wrap items-center gap-1 pt-1">
            <span className="text-[10px] text-[var(--text-secondary)] font-bold">پیشنهاد سریع نقش:</span>
            {COMMON_ROLES.map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => {
                  // Fill the latest contributor's role or first empty role
                  const emptyIdx = items.findIndex((it) => !it.role || it.role === 'همکار');
                  if (emptyIdx >= 0) {
                    handleRoleChange(emptyIdx, role);
                  } else if (items.length > 0) {
                    handleRoleChange(items.length - 1, role);
                  }
                }}
                className="px-2 py-0.5 rounded-lg bg-[var(--card-bg)] hover:bg-[#1B889A]/15 border border-[var(--card-border)] hover:border-[#1B889A] text-[10px] text-[var(--text-secondary)] hover:text-[#1B889A] transition-colors"
              >
                + {role}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="p-4 rounded-xl border border-dashed border-[var(--card-border)] text-center text-xs text-[var(--text-secondary)]">
          هنوز کسی انتخاب نشده است. از دکمه‌های بالا اعضای تیم را انتخاب کنید یا فرد جدیدی بیفزایید.
        </div>
      )}

      {/* Helper Note */}
      <p className="text-[10px] text-[var(--text-secondary)] font-serif-persian flex items-center gap-1">
        <span>💡</span>
        <span>{helperText}</span>
      </p>
    </div>
  );
};
