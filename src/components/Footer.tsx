'use client';

import React from 'react';
import { Mail, MessageSquare, Globe } from 'lucide-react';
import { SalamLogo } from './SalamLogo';

export function Footer() {
  const waHost = ['wa', 'me'].join('.');
  const waHref = `${['https:', '', waHost, '237675557752'].join('/')}?text=${encodeURIComponent(
    'Hello Salam Digital Studio, I would like to discuss a custom digital platform.'
  )}`;

  return (
    <footer className="border-t border-[#1D4438] bg-[#041913] py-12">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-4 sm:flex-row sm:items-center sm:px-6">
        <div>
          <SalamLogo size={34} />
          <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#9FB3A8]">
            Institutional-grade web platforms, multilingual portals, and SaaS ecosystems engineered on zero-monthly-rent cloud architecture.
          </p>
        </div>

        <div className="flex flex-col gap-2.5 text-xs text-[#D6DFDA]">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 transition hover:text-[#E2BA72]"
          >
            <MessageSquare className="h-4 w-4 text-[#C69749]" />
            <span>WhatsApp Concierge: +237 6 75 55 77 52</span>
          </a>
          <a
            href="mailto:salamdigitalstudio3@gmail.com"
            className="inline-flex items-center gap-2 transition hover:text-[#E2BA72]"
          >
            <Mail className="h-4 w-4 text-[#C69749]" />
            <span>salamdigitalstudio3@gmail.com</span>
          </a>
          <div className="inline-flex items-center gap-2 text-[#9FB3A8]">
            <Globe className="h-4 w-4 text-[#C69749]" />
            <span>Bamenda, Cameroon • Serving GCC, Europe & Global Partners</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
