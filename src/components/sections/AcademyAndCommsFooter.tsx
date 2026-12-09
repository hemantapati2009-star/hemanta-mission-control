import React, { useState } from 'react';
import {
  Copy,
  Check,
  ExternalLink,
  Send,
  Linkedin,
  Mail,
  Globe,
  Radio,
} from 'lucide-react';
import { MISSION_MANIFEST } from '../../data/missionManifest';
import { useMissionScroll } from '../chrome/SmoothScrollProvider';
import { telemetryAudio } from '../../utils/telemetryAudio';

export const AcademyAndCommsFooter: React.FC = () => {
  const { scrollToId } = useMissionScroll();
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [err, setErr] = useState('');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(MISSION_MANIFEST.director.email);
      setCopied(true);
      telemetryAudio.beep(880, 0.05);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.includes('@') || form.message.trim().length < 6) {
      setErr('Please fill in your name, a valid email address, and a message.');
      return;
    }
    setErr('');
    telemetryAudio.beep(920, 0.08);
    setSent(true);
  };

  return (
    <section
      id="dsn-comms"
      className="relative z-10 bg-[#0C0D10] text-[#E6E8EC] pt-24 pb-12 px-6 sm:px-10 lg:px-16"
    >
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Academy & Leadership Qualification */}
        <div>
          <div className="pb-8 border-b border-white/10">
            <span className="font-mono-tech text-[11px] tracking-[0.22em] text-[#FC3D21]">
              06 // FLIGHT QUALIFICATION // EDUCATION &amp; LEADERSHIP
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mt-2">
              Academic Trajectory &amp;{' '}
              <span className="font-editorial italic font-normal text-[#F59E0B]">Service</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-10">
            {/* Education Timeline */}
            <div className="lg:col-span-6 space-y-4">
              <div className="font-mono-tech text-xs tracking-widest text-[#94A3B8] mb-3">
                ACADEMIC STATIONS
              </div>
              {MISSION_MANIFEST.education.map((edu) => (
                <div
                  key={edu.institution}
                  className="border-t border-white/15 pt-5 pb-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[10px] mb-2">
                    <span className="text-[#FC3D21] font-semibold">{edu.period}</span>
                    <span className="text-[#9CA3AF]">{edu.location}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#F8FAFC]">{edu.institution}</h3>
                  <div className="font-mono-tech text-xs text-[#D99B26] mt-0.5">{edu.grade}</div>
                  <p className="text-sm text-[#D1D5DB] mt-2.5 leading-relaxed">{edu.summary}</p>
                </div>
              ))}
            </div>

            {/* Leadership Matrix */}
            <div className="lg:col-span-6 border-t border-white/15 divide-y divide-white/10">
              <div className="py-4 font-mono-tech text-xs tracking-widest text-[#9CA3AF]">
                LEADERSHIP &amp; INITIATIVES
              </div>
              {MISSION_MANIFEST.leadershipRoles.map((role) => (
                <div key={role.code} className="p-5 space-y-1">
                  <div className="flex items-center justify-between font-mono-tech text-[10px]">
                    <span className="text-[#FC3D21]">{role.code}</span>
                    <span className="text-[#34D399]">{role.role}</span>
                  </div>
                  <div className="font-display text-lg font-bold text-[#F8FAFC]">{role.org}</div>
                  <p className="text-sm text-[#CBD5E1] leading-relaxed">{role.scope}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* DSN Comms Uplink */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 border-t border-white/10 pt-16">
          <div className="lg:col-span-5 space-y-6">
            <span className="font-mono-tech text-[11px] tracking-[0.22em] text-[#FC3D21]">
              DSN UPLINK // CONTACT
            </span>
            <h3 className="font-display text-3xl sm:text-4xl font-bold">
              Open a Direct{' '}
              <span className="font-editorial italic font-normal text-[#F59E0B]">Frequency</span>
            </h3>
            <p className="text-sm text-[#CBD5E1] leading-relaxed">
              For university admissions inquiries, astrophysics research collaborations, or Model UN
              / speaking invitations, reach out directly.
            </p>

            <div className="bg-[#0D1119] border border-white/15 p-4 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="font-mono-tech text-[10px] text-[#94A3B8] block">
                  DIRECT EMAIL
                </span>
                <span className="font-mono-tech text-sm text-white break-all">
                  {MISSION_MANIFEST.director.email}
                </span>
              </div>
              <button
                onClick={handleCopy}
                className="px-3 py-2 border border-white/20 hover:border-[#FC3D21] font-mono-tech text-[10px] inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#34D399]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'COPIED' : 'COPY'}</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-3 font-mono-tech text-xs">
              <a
                href={`mailto:${MISSION_MANIFEST.director.email}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/20 hover:border-[#FC3D21] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#FC3D21]" />
                <span>MAILTO</span>
              </a>
              <a
                href={MISSION_MANIFEST.director.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/20 hover:border-[#FC3D21] transition-colors"
              >
                <Linkedin className="w-4 h-4 text-[#F59E0B]" />
                <span>LINKEDIN</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href={MISSION_MANIFEST.director.legacySite}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/20 hover:border-[#FC3D21] transition-colors"
              >
                <Globe className="w-4 h-4 text-[#94A3B8]" />
                <span>ARCHIVE</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#14161B] border border-white/12 p-6 sm:p-8 rounded-br-[40px]">
            {sent ? (
              <div className="py-10 text-center space-y-4">
                <Radio className="w-9 h-9 text-[#34D399] mx-auto" />
                <div className="font-mono-tech text-sm font-bold text-[#34D399] tracking-widest">
                  TRANSMISSION PACKET LOGGED
                </div>
                <p className="text-sm text-[#CBD5E1] max-w-md mx-auto">
                  Your message is ready to send directly via your mail client or copy for reference.
                </p>
                <div className="flex justify-center gap-3">
                  <a
                    href={`mailto:${MISSION_MANIFEST.director.email}?subject=${encodeURIComponent(
                      form.subject || 'Portfolio Inquiry'
                    )}&body=${encodeURIComponent(`From: ${form.name} (${form.email})\n\n${form.message}`)}`}
                    className="px-5 py-2.5 bg-[#FC3D21] text-white font-mono-tech text-xs font-semibold"
                  >
                    OPEN IN EMAIL CLIENT
                  </a>
                  <button
                    onClick={() => {
                      setSent(false);
                      setForm({ name: '', email: '', subject: '', message: '' });
                    }}
                    className="px-4 py-2.5 border border-white/20 font-mono-tech text-xs cursor-pointer"
                  >
                    NEW PACKET
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono-tech text-[10px] text-[#94A3B8] mb-1.5">
                      SENDER NAME
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Admissions / Researcher"
                      className="w-full px-3.5 py-2.5 bg-[#07090E] border border-white/15 text-sm focus:outline-none focus:border-[#FC3D21]"
                    />
                  </div>
                  <div>
                    <label className="block font-mono-tech text-[10px] text-[#94A3B8] mb-1.5">
                      RETURN EMAIL
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="name@university.edu"
                      className="w-full px-3.5 py-2.5 bg-[#07090E] border border-white/15 text-sm focus:outline-none focus:border-[#FC3D21]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-mono-tech text-[10px] text-[#94A3B8] mb-1.5">
                    SUBJECT
                  </label>
                  <input
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="College Application / Research Collaboration"
                    className="w-full px-3.5 py-2.5 bg-[#07090E] border border-white/15 text-sm focus:outline-none focus:border-[#FC3D21]"
                  />
                </div>
                <div>
                  <label className="block font-mono-tech text-[10px] text-[#94A3B8] mb-1.5">
                    MESSAGE
                  </label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Write your transmission..."
                    className="w-full px-3.5 py-2.5 bg-[#07090E] border border-white/15 text-sm focus:outline-none focus:border-[#FC3D21] resize-none"
                  />
                </div>
                {err && <p className="font-mono-tech text-xs text-[#FC3D21]">{err}</p>}
                <button
                  type="submit"
                  className="px-6 py-3 rounded-full bg-[#FC3D21] hover:bg-[#e53217] text-white font-mono-tech text-xs font-bold tracking-widest inline-flex items-center gap-2 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>TRANSMIT PACKET</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Clean Signature Footer (landonorris.com + chinmayayuvakendra.com diamond rule) */}
        <footer className="bg-[#14161B] border border-white/10 rounded-2xl p-8 sm:p-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
            <div className="md:col-span-7">
              <div className="font-mono-tech text-[10px] tracking-[0.22em] text-[#FC3D21] mb-3">
                END OF TELEMETRY // MISSION CONTINUES
              </div>
              <div className="font-display text-4xl sm:text-6xl font-bold tracking-tight leading-none">
                ALWAYS REACHING
                <span className="block font-editorial italic font-normal text-[#F59E0B] mt-1">
                  higher orbit.
                </span>
              </div>
            </div>

            <div className="md:col-span-5 space-y-2 font-mono-tech text-xs">
              {[
                { id: 'launchpad', label: '00 PAD 39A', active: true },
                { id: 'payload-bay', label: '02 PAYLOAD BAY', active: false },
                { id: 'flight-log', label: '04 FLIGHT LOG', active: false },
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToId(link.id)}
                  className="w-full flex items-center justify-between py-2 text-left hover:text-[#FC3D21] transition-colors cursor-pointer"
                >
                  <span className={link.active ? 'text-[#FC3D21]' : 'text-[#CBD5E1]'}>
                    {link.label}
                  </span>
                  {link.active && (
                    <span className="flex-1 mx-4 h-[1px] bg-[#FC3D21] relative">
                      <span className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rotate-45 bg-[#FC3D21]" />
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 font-mono-tech text-[11px] text-[#94A3B8]">
            <span>© 2026 Hemanta Pati · Building at the intersection of science, systems &amp; society</span>
            <span>CIRS · CLASS OF 2028</span>
          </div>
        </footer>
      </div>
    </section>
  );
};
