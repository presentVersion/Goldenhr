import * as React from 'react';
import { ScanLine, RotateCw, AlertCircle, CheckCircle2, DoorClosed, DoorOpen, ShieldCheck } from 'lucide-react';
import { Chip } from '@/components/ui/chip';
import { MivoCard } from '@/components/ui/mivo-card';
import { MivoButton } from '@/components/ui/mivo-button';
import TearTicket from '@/components/ui/react-bits/TearTicket';
import StatusMark from '@/components/ui/react-bits/StatusMark';
import { store, useAppStore } from '@/services/store';
import { animateScreenEnter } from '@/lib/motion';

export const S13Gate: React.FC = () => {
  const { cases, documents } = useAppStore();
  const containerRef = React.useRef<HTMLDivElement>(null);

  const [hasScanned, setHasScanned] = React.useState(true);
  const [manualInput, setManualInput] = React.useState('');
  const [roomOpened, setRoomOpened] = React.useState(false);

  React.useEffect(() => {
    animateScreenEnter(containerRef.current);
  }, []);

  const activeCase = cases.find((c) => c.id === 'GH-2026-8812') || cases[0];
  const isTriageConfirmed = activeCase?.state === 'TRIAGE_CONFIRMED' || activeCase?.triage_esi !== undefined;
  const hasVerifiedDoc = documents.some((d) => d.status === 'verified');

  const isPassOpen = isTriageConfirmed && hasVerifiedDoc;

  const handleSimulateScan = () => {
    setHasScanned(true);
    setRoomOpened(false);
  };

  const handleManualLookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (manualInput.trim()) {
      setHasScanned(true);
      setRoomOpened(false);
    }
  };

  const handleOpenRoom = () => {
    setRoomOpened(true);
  };

  return (
    <div ref={containerRef} className="w-full max-w-[540px] mx-auto p-4 md:p-6 pb-28 space-y-6 flex flex-col items-center min-h-[calc(100vh-72px)] text-slate-900 dark:text-slate-100">
      <div className="w-full text-left pb-2 border-b border-slate-200/80 dark:border-white/10">
        <h1 className="text-2xl font-black text-slate-900 dark:text-white leading-tight">
          Fast-Track Gate Barrier (F15)
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Instant barrier validation via signed ambulance Case Capsule QR.
        </p>
      </div>

      {/* Scanner View: 4:3 Area with Corner Guides */}
      <div className="w-full aspect-[4/3] rounded-3xl bg-slate-950 relative overflow-hidden flex flex-col items-center justify-center border-2 border-rose-500/80 shadow-2xl">
        {/* Animated Corner Guides */}
        <div className="absolute top-4 left-4 h-8 w-8 border-t-4 border-l-4 border-rose-500 rounded-tl-xl" />
        <div className="absolute top-4 right-4 h-8 w-8 border-t-4 border-r-4 border-rose-500 rounded-tr-xl" />
        <div className="absolute bottom-4 left-4 h-8 w-8 border-b-4 border-l-4 border-rose-500 rounded-bl-xl" />
        <div className="absolute bottom-4 right-4 h-8 w-8 border-b-4 border-r-4 border-rose-500 rounded-br-xl" />

        <ScanLine className="h-20 w-20 text-rose-500 animate-pulse" />
        <span className="text-xs font-mono font-bold text-rose-400 mt-2 tracking-widest uppercase">
          Scanning Ambulance Capsule QR
        </span>
      </div>

      {/* Result Card After Scan */}
      {hasScanned && (
        <MivoCard waveArch="top" className="w-full p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[10px] font-bold text-slate-400 uppercase">Scanned Incident</div>
              <div className="text-xl font-mono font-black text-slate-900 dark:text-white">
                {activeCase?.id || 'GH-2026-8812'}
              </div>
            </div>

            <span
              className={`text-[10px] font-black uppercase px-3 py-1 rounded-full ${
                isPassOpen
                  ? 'bg-[#D4FF00] text-black shadow-sm'
                  : 'bg-amber-500/20 text-amber-600 dark:text-amber-400'
              }`}
            >
              {isPassOpen ? 'Pass Open (Green)' : 'Waiting for Triage / Docs'}
            </span>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-200/60 dark:border-white/10 text-xs">
            <StatusMark
              status={isTriageConfirmed ? 'done' : 'running'}
              label={isTriageConfirmed ? 'Clinician Triage Confirmed (ESI 2)' : 'Waiting for Clinician Triage'}
              doneColor="#10B981"
              size={18}
              strike={false}
            />
            <StatusMark
              status={hasVerifiedDoc ? 'done' : 'pending'}
              label={hasVerifiedDoc ? 'Patient ID Verified at Desk' : 'Pending Verification'}
              doneColor="#10B981"
              size={18}
              strike={false}
            />
          </div>

          <div className="pt-2 flex justify-center">
            <TearTicket
              width={440}
              height={180}
              stubSize={130}
              radius={20}
              background="#27272A"
              color="#F8FAFC"
              onTear={handleOpenRoom}
              stub={
                <div className="text-center space-y-1">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-[#D4F933]">FAST-TRACK PASS</div>
                  <div className="text-sm font-black">BAY 01</div>
                  <div className="text-[10px] text-slate-400">Pull to open gate</div>
                </div>
              }
            >
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase tracking-widest text-rose-400">AMBULANCE CAPSULE</span>
                <h3 className="text-lg font-black">{activeCase?.id || 'GH-2026-8812'}</h3>
                <p className="text-xs text-slate-300">Tear stub to authorize emergency barrier</p>
              </div>
            </TearTicket>
          </div>

          <div className="pt-2">
            <MivoButton
              label={roomOpened ? 'BARRIER LOWERED • PASS AUTHORIZED' : 'OPEN FAST-TRACK BARRIER'}
              sublabel="Electronic gate release for Ambulance 04"
              onClick={handleOpenRoom}
              disabled={!isPassOpen || roomOpened}
              variant="emergency"
              size="md"
              arrowIcon={true}
            />
          </div>
        </MivoCard>
      )}
    </div>
  );
};
