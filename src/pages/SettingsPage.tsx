import React, { useState } from 'react';
import { useCycle } from '../context/CycleContext';
import {
  User,
  Layers,
  Download,
  Upload,
  RotateCcw,
  ShieldCheck,
  Check
} from 'lucide-react';
import type { UserProfile } from '../types';

export const SettingsPage: React.FC = () => {
  const {
    user,
    updateUserProfile,
    presets,
    activePresetId,
    loadPreset,
    resetToDefault,
    exportDataJSON,
    importDataJSON,
    openDisclaimerModal,
  } = useCycle();

  const [name, setName] = useState(user.name);
  const [ageGroup, setAgeGroup] = useState(user.ageGroup);
  const [menarcheAge] = useState<number>(user.menarcheAge || 13);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [importError, setImportError] = useState(false);
  const [jsonInput, setJsonInput] = useState('');
  const [showJsonBox, setShowJsonBox] = useState(false);

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      name,
      ageGroup,
      menarcheAge: Number(menarcheAge) || 13,
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleDownloadJSON = () => {
    const dataStr = exportDataJSON();
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `cyclesense-backup-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJSON = () => {
    if (!jsonInput.trim()) return;
    const success = importDataJSON(jsonInput);
    if (success) {
      setShowJsonBox(false);
      setJsonInput('');
      setImportError(false);
      alert('Data imported successfully!');
    } else {
      setImportError(true);
    }
  };

  return (
    <div className="space-y-6 pb-12 max-w-4xl mx-auto">
      {/* Top Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 tracking-tight">
          Profile & Application Settings
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Manage personal health data, demo presets, backup files, and notification preferences
        </p>
      </div>

      {/* Demo Preset Switcher Card */}
      <div className="glass-card rounded-3xl p-6 sm:p-7 border border-brand-200/80 shadow-soft space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-brand-50 text-brand-600">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold font-display text-slate-900">
                Demo Profile & Pattern Switcher
              </h3>
              <p className="text-xs text-slate-500">
                Switch instantly between realistic sample profiles to test different mathematical models
              </p>
            </div>
          </div>
          <span className="text-[10px] px-2.5 py-1 rounded-full bg-brand-100 text-brand-800 font-bold uppercase tracking-wider">
            Interactive Test Hub
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          {presets.map((preset) => {
            const isSelected = activePresetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => loadPreset(preset.id)}
                className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                  isSelected
                    ? 'border-brand-500 bg-brand-50/90 text-brand-950 ring-2 ring-brand-200 shadow-sm'
                    : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-xs text-slate-900">{preset.name}</span>
                    {isSelected && (
                      <span className="text-[10px] px-2 py-0.5 rounded-md bg-brand-600 text-white font-bold">
                        ACTIVE
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] font-semibold text-brand-700">{preset.tagline}</p>
                  <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{preset.description}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* User Profile Form */}
      <div className="glass-card rounded-3xl p-6 sm:p-7 border border-purple-100/80 shadow-soft">
        <h3 className="text-base font-bold font-display text-slate-900 mb-4 flex items-center gap-2">
          <User className="w-5 h-5 text-brand-600" />
          <span>Personal Information</span>
        </h3>

        <form onSubmit={handleProfileSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Preferred Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-brand-500 text-xs font-medium text-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Age Group
              </label>
              <select
                value={ageGroup}
                onChange={(e) => setAgeGroup(e.target.value as UserProfile['ageGroup'])}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-brand-500 text-xs font-medium text-slate-800"
              >
                <option value="under_20">&lt; 20 years</option>
                <option value="20_25">20 – 25 years</option>
                <option value="26_30">26 – 30 years</option>
                <option value="31_35">31 – 35 years</option>
                <option value="36_40">36 – 40 years</option>
                <option value="41_45">41 – 45 years</option>
                <option value="45_plus">45+ years</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="text-xs text-slate-500">
              {savedSuccess ? <strong className="text-emerald-600 flex items-center gap-1"><Check className="w-4 h-4" /> Changes saved!</strong> : ''}
            </span>
            <button
              type="submit"
              className="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow-soft transition-all"
            >
              Save Profile Changes
            </button>
          </div>
        </form>
      </div>

      {/* Local Data Backup & Export / Import */}
      <div className="glass-card rounded-3xl p-6 sm:p-7 border border-purple-100/80 shadow-soft space-y-4">
        <div>
          <h3 className="text-base font-bold font-display text-slate-900">
            Local Data Storage & Portability
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Your data is stored privately in your local browser storage. You can backup or restore anytime.
          </p>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <button
            onClick={handleDownloadJSON}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-800 rounded-xl transition-colors shadow-sm"
          >
            <Download className="w-4 h-4 text-brand-600" />
            <span>Export Backup (JSON)</span>
          </button>

          <button
            onClick={() => setShowJsonBox(!showJsonBox)}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-800 rounded-xl transition-colors shadow-sm"
          >
            <Upload className="w-4 h-4 text-brand-600" />
            <span>Import JSON</span>
          </button>

          <button
            onClick={resetToDefault}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-rose-50 border border-rose-200 hover:bg-rose-100 text-xs font-bold text-rose-800 rounded-xl transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset to Sample Data</span>
          </button>
        </div>

        {showJsonBox && (
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
            <label className="block text-xs font-bold text-slate-700">Paste JSON Backup Data:</label>
            <textarea
              rows={4}
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
              placeholder="Paste CycleSense JSON string here..."
              className="w-full p-2.5 rounded-xl border border-slate-200 text-xs font-mono"
            />
            {importError && (
              <p className="text-xs text-rose-600 font-semibold">Invalid JSON structure. Please check data.</p>
            )}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowJsonBox(false)}
                className="px-3 py-1.5 text-xs text-slate-600"
              >
                Cancel
              </button>
              <button
                onClick={handleImportJSON}
                className="px-4 py-1.5 bg-brand-600 text-white rounded-xl text-xs font-bold"
              >
                Confirm Import
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Medical Safety & Terms */}
      <div className="p-5 rounded-3xl bg-slate-50 border border-slate-200 flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-5 h-5 text-brand-600 shrink-0" />
          <div className="text-xs text-slate-600">
            <span className="font-bold text-slate-900 block">Medical Safety & Privacy Commitments</span>
            CycleSense is an educational self-tracking tool and does not provide medical diagnoses.
          </div>
        </div>

        <button
          onClick={openDisclaimerModal}
          className="text-xs font-bold text-brand-700 hover:underline"
        >
          View Full Safety Policy
        </button>
      </div>
    </div>
  );
};
