import React from 'react';
import { Shield, AlertCircle, ExternalLink } from 'lucide-react';
import { useCycle } from '../../context/CycleContext';
import { Modal } from '../common/Modal';

export const MedicalDisclaimerBanner: React.FC = () => {
  const { openDisclaimerModal } = useCycle();

  return (
    <div className="bg-gradient-to-r from-brand-50/60 via-purple-50/40 to-rose-50/40 border-t border-b border-purple-100/60 px-4 py-2.5 text-xs text-slate-600 flex items-center justify-between gap-3">
      <div className="flex items-center gap-2 max-w-4xl mx-auto w-full">
        <Shield className="w-4 h-4 text-brand-600 shrink-0" />
        <p className="line-clamp-1 sm:line-clamp-none">
          <strong className="font-semibold text-slate-800">Medical Safety:</strong> CycleSense is an educational and pattern tracking tool. It does not diagnose PCOS/PCOD or replace professional healthcare advice.
        </p>
        <button
          onClick={openDisclaimerModal}
          className="ml-auto shrink-0 text-brand-700 font-medium hover:underline flex items-center gap-1"
        >
          <span>Learn more</span>
          <ExternalLink className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};

export const MedicalDisclaimerModal: React.FC = () => {
  const { isDisclaimerModalOpen, closeDisclaimerModal } = useCycle();

  return (
    <Modal
      isOpen={isDisclaimerModalOpen}
      onClose={closeDisclaimerModal}
      title="Medical Safety & Clinical Boundaries"
      subtitle="Our commitment to responsible health technology"
      maxWidth="xl"
    >
      <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
        <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 text-amber-900 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-amber-900">Not a Diagnostic Medical Device</h4>
            <p className="text-xs text-amber-800 mt-1">
              CycleSense is designed for self-tracking, pattern recognition, and appointment preparation. It does not diagnose PCOS, PCOD, endometriosis, or any endocrine condition.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="font-bold text-slate-900 text-base">Key Guiding Principles</h4>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
            <h5 className="font-semibold text-slate-800 text-xs uppercase tracking-wider">
              1. Uncertainty-Aware Estimation
            </h5>
            <p className="text-xs text-slate-600 mt-1">
              Estimated period windows are statistical ranges derived from your historical logs. They are not absolute guarantees. Irregular cycles naturally vary due to stress, sleep, ovulatory timing, and endocrine shifts.
            </p>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
            <h5 className="font-semibold text-slate-800 text-xs uppercase tracking-wider">
              2. Objective Language & No Medical Prescriptions
            </h5>
            <p className="text-xs text-slate-600 mt-1">
              CycleSense will never tell you that you &quot;have&quot; an illness or advise you to start or stop prescription medications. All insights are phrased as &quot;Observed pattern in your logged data&quot;.
            </p>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
            <h5 className="font-semibold text-slate-800 text-xs uppercase tracking-wider">
              3. Clinical Communication Support
            </h5>
            <p className="text-xs text-slate-600 mt-1">
              We provide structured timeline exports and clinical summaries to help you have informed, evidence-supported discussions with your OB/GYN, endocrinologist, or primary physician.
            </p>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-end">
          <button
            onClick={closeDisclaimerModal}
            className="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-semibold transition-colors"
          >
            I Understand
          </button>
        </div>
      </div>
    </Modal>
  );
};
