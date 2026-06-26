import React from "react";
import { KeyRound, Mail, Globe, Shield, Building2 } from "lucide-react";

export default function VSnapLicense() {
  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
      <div className="max-w-3xl mx-auto space-y-5">

        {/* Header */}
        <div className="flex items-center gap-4 bg-white rounded-xl border border-gray-100 shadow-sm px-5 py-4">
          <div className="p-3 bg-blue-50 rounded-xl">
            <KeyRound className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">License</h1>
            <p className="text-sm text-gray-500 mt-0.5">Software license terms and support details.</p>
          </div>
        </div>

        {/* License Card */}
        <div className="relative bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden p-7">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 via-cyan-500 to-emerald-500" />
          <div className="text-center space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-widest">
              <Shield size={11} /> Licensed Software
            </span>
            <div className="flex items-center justify-center gap-2 mt-2">
              <Building2 className="w-5 h-5 text-gray-400" />
              <h2 className="text-xl font-bold text-gray-900">BOTIVATE SERVICES LLP</h2>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed max-w-lg mx-auto">
              This software is developed exclusively by Botivate Services LLP for use by its clients.
              Unauthorized use, distribution, or copying of this software is strictly prohibited
              and may result in legal action.
            </p>
          </div>
        </div>

        {/* License Details */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-4">
          <h2 className="font-bold text-gray-900">License Terms</h2>
          <div className="space-y-3 text-sm text-gray-600">
            {[
              "This software license is granted exclusively to the purchasing organization.",
              "The software may not be resold, sublicensed, or redistributed without written consent.",
              "Modifications to the source code require prior written approval from Botivate Services LLP.",
              "This license is valid for the duration specified in the service agreement.",
              "Support and updates are included during the active license period.",
            ].map((term, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-[10px] font-bold text-blue-600">{i + 1}</span>
                </div>
                <p>{term}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <h2 className="font-bold text-gray-900 mb-1">Contact & Support</h2>
          <p className="text-sm text-gray-500 mb-4">For license inquiries or technical support, reach out to our team.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a href="mailto:info@botivate.in"
              className="flex items-center gap-3 p-4 rounded-xl border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all group">
              <div className="p-2 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors">
                <Mail className="w-4 h-4 text-blue-700" />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-medium">Email</p>
                <p className="text-sm font-semibold text-gray-800">info@botivate.in</p>
              </div>
            </a>
            <a href="https://www.botivate.in" target="_blank" rel="noreferrer"
              className="flex items-center gap-3 p-4 rounded-xl border border-gray-200 hover:border-emerald-300 hover:bg-emerald-50 transition-all group">
              <div className="p-2 bg-emerald-100 rounded-lg group-hover:bg-emerald-200 transition-colors">
                <Globe className="w-4 h-4 text-emerald-700" />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-medium">Website</p>
                <p className="text-sm font-semibold text-gray-800">www.botivate.in</p>
              </div>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
