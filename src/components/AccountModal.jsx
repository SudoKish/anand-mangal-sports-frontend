import React, { useState } from 'react';
import { X, User, MapPin, Package, Phone, Mail, Award, Clock } from 'lucide-react';
import { STORE_INFO } from '../data/sportsData';

const AccountModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative w-full max-w-md bg-zinc-950 border border-zinc-800 rounded-xl shadow-2xl p-6 z-10 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-brand-red/20 border border-brand-red text-brand-red flex items-center justify-center font-bold">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-white text-base">Athlete Account</h3>
              <p className="text-xs text-zinc-400">Anand Mangal Sports Club Member</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-zinc-400 hover:text-white rounded-full hover:bg-zinc-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Profile Details */}
        <div className="bg-zinc-900/60 rounded-lg p-4 border border-zinc-800/80 space-y-2 text-xs">
          <div className="flex justify-between items-center text-zinc-300">
            <span className="text-zinc-500 font-mono">Member:</span>
            <span className="font-medium text-white">Rahul Sharma</span>
          </div>
          <div className="flex justify-between items-center text-zinc-300">
            <span className="text-zinc-500 font-mono">Mobile:</span>
            <span className="font-mono text-white">+91 98765 43210</span>
          </div>
          <div className="flex justify-between items-center text-zinc-300">
            <span className="text-zinc-500 font-mono">Email:</span>
            <span className="text-white">rahul.sports@gmail.com</span>
          </div>
          <div className="flex justify-between items-center text-zinc-300">
            <span className="text-zinc-500 font-mono">Club Tier:</span>
            <span className="text-brand-neon font-semibold flex items-center gap-1">
              <Award className="w-3.5 h-3.5" /> Gold Athlete (Arvi Division)
            </span>
          </div>
        </div>

        {/* Local Store Pickup Info */}
        <div className="bg-brand-red/10 border border-brand-red/30 rounded-lg p-3 text-xs space-y-1">
          <div className="font-semibold text-white flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-brand-red" />
            <span>Primary Local Store:</span>
          </div>
          <p className="text-zinc-300 text-[11px] leading-relaxed">
            {STORE_INFO.address}
          </p>
          <div className="text-brand-red text-[11px] font-mono pt-1 flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span>{STORE_INFO.openingHours}</span>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-2 pt-2">
          <button
            onClick={onClose}
            className="w-full py-2.5 bg-brand-red hover:bg-brand-redHover text-white font-medium text-xs uppercase tracking-wider rounded-lg transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

export default AccountModal;
