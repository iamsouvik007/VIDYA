import React, { useEffect, useRef, useState } from 'react';
import {
  Camera,
  Globe,
  Link2,
  Lock,
  Mail,
  MapPin,
  Phone,
  Trash2,
  User,
} from 'lucide-react';
import type { PersonalInfo, ProfileImageReference } from '../../../types/resume';
import {
  ACCEPTED_IMAGE_TYPES,
  MAX_PROFILE_IMAGE_BYTES,
} from '../../../resume/constants/resumeConfig';
import {
  deleteProfileImageBlob,
  getProfileImageBlob,
  saveProfileImageBlob,
} from '../../../resume/services/resumeStorage.service';
import {
  formatBytes,
  validatePersonalInfo,
} from '../../../resume/utils/resumeHelpers';

interface StepPersonalInfoProps {
  resumeId: string;
  personalInfo: PersonalInfo;
  profileImage?: ProfileImageReference;
  supportsPhoto: boolean;
  onChangeInfo: (next: PersonalInfo) => void;
  onChangeImage: (next: ProfileImageReference | undefined) => void;
}

export default function StepPersonalInfo({
  resumeId,
  personalInfo,
  profileImage,
  supportsPhoto,
  onChangeInfo,
  onChangeImage,
}: StepPersonalInfoProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [loadedPreview, setLoadedPreview] = useState<{ blobKey: string; url: string } | null>(null);
  const errors = validatePersonalInfo(personalInfo);
  const blobKey = profileImage?.blobKey;
  const previewUrl = blobKey && loadedPreview?.blobKey === blobKey ? loadedPreview.url : null;

  useEffect(() => {
    let active = true;
    let url: string | null = null;
    if (!blobKey) return;
    getProfileImageBlob(blobKey).then((blob) => {
      if (!active || !blob) return;
      url = URL.createObjectURL(blob);
      setLoadedPreview({ blobKey, url });
    });
    return () => {
      active = false;
      if (url) URL.revokeObjectURL(url);
    };
  }, [blobKey]);

  const setField = (key: keyof PersonalInfo, value: string) => {
    onChangeInfo({ ...personalInfo, [key]: value });
  };

  const handlePhotoUpload = async (file: File | null) => {
    if (!file) return;
    setPhotoError(null);
    if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
      setPhotoError('Use a JPEG, PNG, or WebP portrait image.');
      return;
    }
    if (file.size > MAX_PROFILE_IMAGE_BYTES) {
      setPhotoError('Image exceeds the 4 MB size limit.');
      return;
    }
    try {
      const previousKey = profileImage?.blobKey;
      const ref = await saveProfileImageBlob(resumeId, file);
      if (previousKey) {
        await deleteProfileImageBlob(previousKey);
      }
      onChangeImage(ref);
    } catch {
      setPhotoError('Could not store portrait in browser storage.');
    }
  };

  const handleRemovePhoto = async () => {
    if (profileImage?.blobKey) {
      await deleteProfileImageBlob(profileImage.blobKey);
    }
    onChangeImage(undefined);
    setPhotoError(null);
  };

  const inputBase =
    'w-full h-10 rounded-xl border bg-[#060A0E] px-3 text-sm text-[#EEF2F6] placeholder-[#4E5A68] focus:outline-none transition-colors';

  return (
    <div className="space-y-5">
      {/* Profile Photograph */}
      <div className="rounded-xl border border-[#1C2633] bg-[#0B1017] p-4 space-y-3">
        <div className="flex flex-wrap items-center gap-4">
          <div className="relative h-16 w-16 rounded-full overflow-hidden border border-[#273545] bg-[#060A0E] shrink-0 flex items-center justify-center">
            {previewUrl ? (
              <img
                src={previewUrl}
                alt="Profile preview"
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <User size={22} className="text-[#4E5A68]" />
            )}
          </div>

          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-[#EEF2F6]">Profile Photograph</span>
              {!supportsPhoto && (
                <span className="rounded border border-[#CCA068]/32 bg-[#CCA068]/10 px-1.5 py-0.2 text-[9.5px] font-mono text-[#DDB788]">
                  Shown on Minimal Image template
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <input
                ref={fileRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={(e) => handlePhotoUpload(e.target.files?.[0] ?? null)}
              />
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#273545] bg-[#101722] px-3 text-xs font-medium text-[#EEF2F6] hover:border-[#6FB2AE]/55 cursor-pointer"
              >
                <Camera size={12.5} className="text-[#6FB2AE]" />
                <span>{profileImage ? 'Replace Photo' : 'Upload Photo'}</span>
              </button>

              {profileImage && (
                <button
                  type="button"
                  onClick={handleRemovePhoto}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#1C2633] bg-[#060A0E] px-2.5 text-xs text-[#95A2B0] hover:border-[#C07A8E]/45 hover:text-[#D89FB0] cursor-pointer"
                >
                  <Trash2 size={12} />
                  <span>Remove</span>
                </button>
              )}

              <button
                type="button"
                disabled
                title="Requires an image-processing backend service configured in backend/."
                className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#1C2633] bg-[#090E14] px-2.5 text-[11px] text-[#6C7A89] cursor-not-allowed"
              >
                <Lock size={10.5} />
                <span>Remove BG (Service Required)</span>
              </button>
            </div>
            {profileImage && (
              <p className="text-[10.5px] font-mono text-[#6C7A89]">
                {profileImage.fileName} · {formatBytes(profileImage.sizeBytes)} · Stored in IndexedDB
              </p>
            )}
            {photoError && <p className="text-xs text-[#D89FB0]">{photoError}</p>}
          </div>
        </div>
      </div>

      {/* Contact & Headline Fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2 space-y-1.5">
          <label htmlFor="pi-fullName" className="flex items-center gap-1.5 text-xs font-medium text-[#CBD3DC]">
            <User size={13} className="text-[#6FB2AE]" />
            <span>Full Name <span className="text-[#C07A8E]">*</span></span>
          </label>
          <input
            id="pi-fullName"
            type="text"
            value={personalInfo.fullName}
            onChange={(e) => setField('fullName', e.target.value)}
            placeholder="e.g. Aarav Sen"
            className={`${inputBase} ${errors.fullName ? 'border-[#C07A8E]/65' : 'border-[#1C2633] focus:border-[#6FB2AE]'}`}
          />
          {errors.fullName && <p className="text-[11px] text-[#D89FB0]">{errors.fullName}</p>}
        </div>

        <div className="sm:col-span-2 space-y-1.5">
          <label htmlFor="pi-title" className="text-xs font-medium text-[#CBD3DC]">
            Professional Title
          </label>
          <input
            id="pi-title"
            type="text"
            value={personalInfo.professionalTitle}
            onChange={(e) => setField('professionalTitle', e.target.value)}
            placeholder="e.g. Computer Science Undergraduate · Full-Stack Engineer"
            className={`${inputBase} border-[#1C2633] focus:border-[#6FB2AE]`}
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="pi-email" className="flex items-center gap-1.5 text-xs font-medium text-[#CBD3DC]">
            <Mail size={13} className="text-[#6D98BC]" />
            <span>Email Address <span className="text-[#C07A8E]">*</span></span>
          </label>
          <input
            id="pi-email"
            type="email"
            value={personalInfo.email}
            onChange={(e) => setField('email', e.target.value)}
            placeholder="name@example.com"
            className={`${inputBase} ${errors.email ? 'border-[#C07A8E]/65' : 'border-[#1C2633] focus:border-[#6FB2AE]'}`}
          />
          {errors.email && <p className="text-[11px] text-[#D89FB0]">{errors.email}</p>}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="pi-phone" className="flex items-center gap-1.5 text-xs font-medium text-[#CBD3DC]">
            <Phone size={13} className="text-[#72A386]" />
            <span>Phone Number</span>
          </label>
          <input
            id="pi-phone"
            type="tel"
            value={personalInfo.phone}
            onChange={(e) => setField('phone', e.target.value)}
            placeholder="+91 98765 43210"
            className={`${inputBase} border-[#1C2633] focus:border-[#6FB2AE]`}
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="pi-location" className="flex items-center gap-1.5 text-xs font-medium text-[#CBD3DC]">
            <MapPin size={13} className="text-[#CCA068]" />
            <span>Location</span>
          </label>
          <input
            id="pi-location"
            type="text"
            value={personalInfo.location}
            onChange={(e) => setField('location', e.target.value)}
            placeholder="Kolkata, India"
            className={`${inputBase} border-[#1C2633] focus:border-[#6FB2AE]`}
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="pi-linkedin" className="flex items-center gap-1.5 text-xs font-medium text-[#CBD3DC]">
            <Link2 size={13} className="text-[#6D98BC]" />
            <span>LinkedIn Profile</span>
          </label>
          <input
            id="pi-linkedin"
            type="url"
            value={personalInfo.linkedin}
            onChange={(e) => setField('linkedin', e.target.value)}
            placeholder="linkedin.com/in/username"
            className={`${inputBase} ${errors.linkedin ? 'border-[#C07A8E]/65' : 'border-[#1C2633] focus:border-[#6FB2AE]'}`}
          />
          {errors.linkedin && <p className="text-[11px] text-[#D89FB0]">{errors.linkedin}</p>}
        </div>

        <div className="sm:col-span-2 space-y-1.5">
          <label htmlFor="pi-website" className="flex items-center gap-1.5 text-xs font-medium text-[#CBD3DC]">
            <Globe size={13} className="text-[#9687DC]" />
            <span>Personal Website / Portfolio / GitHub</span>
          </label>
          <input
            id="pi-website"
            type="url"
            value={personalInfo.website}
            onChange={(e) => setField('website', e.target.value)}
            placeholder="github.com/username or yoursite.dev"
            className={`${inputBase} ${errors.website ? 'border-[#C07A8E]/65' : 'border-[#1C2633] focus:border-[#6FB2AE]'}`}
          />
          {errors.website && <p className="text-[11px] text-[#D89FB0]">{errors.website}</p>}
        </div>
      </div>
    </div>
  );
}
