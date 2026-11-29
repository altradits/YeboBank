"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";

import { useRouter } from "next/navigation";
import { useRate } from "@/lib/rate-context";
import { num } from "@/lib/format";
import LogoMark from "@/components/ui/LogoMark";

export type ProductType = "send" | "savings" | "mpesa" | "chama" | "lightning" | "agent" | "invest";

interface QuickProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProduct?: ProductType;
  initialAmount?: string;
}

const PROVIDERS_BY_COUNTRY: Record<
  "KE" | "ET" | "SO",
  { name: string; currency: string; flag: string; providers: string[]; defaultPhone: string }
> = {
  KE: {
    name: "Kenya",
    currency: "KES",
    flag: "🇰🇪",
    providers: ["M-Pesa", "Airtel Money"],
    defaultPhone: "0712 345 678",
  },
  ET: {
    name: "Ethiopia",
    currency: "ETB",
    flag: "🇪🇹",
    providers: ["Telebirr", "CBE Birr"],
    defaultPhone: "0911 234 567",
  },
  SO: {
    name: "Somalia",
    currency: "SOS",
    flag: "🇸🇴",
    providers: ["EVC Plus", "ZAAD", "Sahal"],
    defaultPhone: "0615 123 456",
  },
};

const META: Record<ProductType, { title: string; icon: string; buttonLabel: string; hint: string }> = {
  send: {
    title: "Direct Cross-Border Send",
    icon: "ti-send",
    buttonLabel: "Send Money Instantly",
    hint: "Send to Telebirr, EVC Plus, or M-Pesa with zero fees.",
  },
  savings: {
    title: "Lock Savings in Sats",
    icon: "ti-lock",
    buttonLabel: "Save",
    hint: "Locks test sats (interest simulated).",
  },
  mpesa: {
    title: "M-Pesa Deposit",
    icon: "ti-device-mobile",
    buttonLabel: "Deposit",
    hint: "Instant STK push to your Safaricom line.",
  },
  chama: {
    title: "Join Chama Circle",
    icon: "ti-users",
    buttonLabel: "Join Chama",
    hint: "Group savings pool protected by multisig.",
  },
  lightning: {
    title: "Send via Lightning",
    icon: "ti-bolt",
    buttonLabel: "Send",
    hint: "Instant sub-second global Bitcoin transfer.",
  },
  agent: {
    title: "Cash In at Agent",
    icon: "ti-cash",
    buttonLabel: "Cash In",
    hint: "Generate instant cash-in voucher code.",
  },
  invest: {
    title: "Request Fund Allocation",
    icon: "ti-trending-up",
    buttonLabel: "Request Allocation",
    hint: "Stewarded wealth management pool.",
  },
};

export default function QuickProductModal({
  isOpen,
  onClose,
  initialProduct = "savings",
  initialAmount,
}: QuickProductModalProps) {
  const router = useRouter();
  const rate = useRate();
  const [mounted, setMounted] = useState(false);

  const [activeTab, setActiveTab] = useState<ProductType>(initialProduct);
  const [kesAmount, setKesAmount] = useState("1000");
  const [phone, setPhone] = useState("0712 345 678");
  const [senderPhone, setSenderPhone] = useState("0712 345 678");
  const [sendCountry, setSendCountry] = useState<"KE" | "ET" | "SO">("ET");
  const [recipientProvider, setRecipientProvider] = useState("Telebirr");
  const [sendRecipient, setSendRecipient] = useState("0911 234 567");
  const [sendAgreed, setSendAgreed] = useState(false);
  const [lockYears, setLockYears] = useState(1);
  const [chamaName, setChamaName] = useState("Umoja Savings Circle");
  const [lightningDest, setLightningDest] = useState("wanjiku@yebobank.com");
  const [satsAmount, setSatsAmount] = useState("10000");

  const [phase, setPhase] = useState<"input" | "processing" | "success">("input");
  const [statusMessage, setStatusMessage] = useState("");

  // Delayed unmount so the exit animation can play before removal.
  const [rendered, setRendered] = useState(isOpen);
  const [closing, setClosing] = useState(false);

  // Switching country refills the demo number only when the field is empty or
  // still holds a demo default — never wipes a number the user typed.
  const selectSendCountry = (country: "KE" | "ET" | "SO") => {
    const countryData = PROVIDERS_BY_COUNTRY[country];
    setSendCountry(country);
    setRecipientProvider(countryData.providers[0]);
    setSendRecipient((prev) => {
      const t = prev.trim();
      const isDefault = t === "" || Object.values(PROVIDERS_BY_COUNTRY).some((c) => c.defaultPhone === t);
      return isDefault ? countryData.defaultPhone : prev;
    });
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isOpen) {
      if (initialProduct) setActiveTab(initialProduct);
      if (initialAmount) setKesAmount(initialAmount);
      setPhase("input");
      setStatusMessage("");
      setSendAgreed(false);
    }
  }, [isOpen, initialProduct, initialAmount]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      setRendered(true);
      setClosing(false);
      return;
    }
    if (!rendered) return;
    setClosing(true);
    const t = setTimeout(() => {
      setRendered(false);
      setClosing(false);
    }, 190);
    return () => clearTimeout(t);
  }, [isOpen, rendered]);

  if (!rendered || !mounted) return null;

  const currentMeta = META[activeTab] || META.savings;
  const numKes = parseFloat(kesAmount.replace(/[^0-9.]/g, "")) || 0;
  const sats = Math.round(numKes * rate.satsPerKes);

  const handleInstantAction = (e: React.FormEvent) => {
    e.preventDefault();
    setPhase("processing");

    setTimeout(() => {
      setPhase("success");
      if (activeTab === "send") {
        const destStr =
          sendCountry === "ET"
            ? `${num(Math.round(numKes * rate.kesEtb))} ETB`
            : sendCountry === "SO"
            ? `${num(Math.round(numKes * rate.kesSos))} SOS`
            : `KES ${num(numKes)}`;
        setStatusMessage(
          `STK Push sent to your M-Pesa line (${senderPhone}). Upon PIN entry, ${destStr} will be instantly credited to ${sendRecipient} via ${recipientProvider}. Zero exchange fee charged via YeboBank.`
        );
      } else if (activeTab === "savings") {
        setStatusMessage(`Successfully locked ${num(sats)} sats at 5.2% APY.`);
      } else if (activeTab === "mpesa") {
        setStatusMessage(`STK Push of KES ${num(numKes)} sent to ${phone}. Enter your M-Pesa PIN.`);
      } else if (activeTab === "chama") {
        setStatusMessage(`Pledge of KES ${num(numKes)} submitted to "${chamaName}".`);
      } else if (activeTab === "lightning") {
        setStatusMessage(`Payment sent to ${lightningDest}.`);
      } else if (activeTab === "agent") {
        setStatusMessage(`Voucher code #YB-8492 generated for cash deposit of KES ${num(numKes)}.`);
      } else {
        setStatusMessage(`Allocation request for KES ${num(numKes)} submitted to Mlinzi steward.`);
      }
    }, 700);
  };

  const handleNavigateToApp = () => {
    onClose();
    router.push(`/login?redirect=/${activeTab === "invest" ? "invest" : activeTab === "agent" ? "agent" : "dashboard"}`);
  };

  return createPortal(
    <div
      className="qpm-overlay"
      data-closing={closing || undefined}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div className="qpm-modal" onClick={(e) => e.stopPropagation()}>
        {/* Card Header with 3D Badge & Title */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "18px 22px",
            borderBottom: "1px solid var(--border-soft)",
            background: "rgba(255, 255, 255, 0.02)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                background: "linear-gradient(135deg, rgba(240, 204, 88, 0.2) 0%, rgba(240, 204, 88, 0.05) 100%)",
                border: "1px solid rgba(240, 204, 88, 0.35)",
                display: "grid",
                placeItems: "center",
                fontSize: 19,
                color: "var(--gold-text)",
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.3)",
                flexShrink: 0,
              }}
            >
              <i className={`ti ${currentMeta.icon}`} />
            </div>
            <div>
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: 17,
                  color: "var(--text)",
                  margin: 0,
                  lineHeight: 1.2,
                }}
              >
                {currentMeta.title}
              </h3>
              <p
                style={{
                  fontSize: 12,
                  color: "var(--muted)",
                  margin: "2px 0 0",
                  lineHeight: 1.3,
                }}
              >
                {currentMeta.hint}
              </p>
            </div>
          </div>
          <button
            className="modal-close"
            onClick={onClose}
            aria-label="Close modal"
            style={{ position: "static" }}
          >
            <i className="ti ti-x" />
          </button>
        </div>

        {/* Card Body */}
        <div style={{ padding: "20px 22px" }}>
          <div key={`${phase}-${activeTab}`} className="qpm-view">
          {phase === "input" && (
            <form onSubmit={handleInstantAction} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {/* SEND (MINIMAL & RESPONSIVE DIRECT CROSS-BORDER) */}
              {activeTab === "send" && (
                <>
                  {/* Sender Section */}
                  <div className="qa-field">
                    <label className="qa-lbl">Your M-Pesa Number (Debit Source)</label>
                    <input
                      type="tel"
                      className="input"
                      value={senderPhone}
                      onChange={(e) => setSenderPhone(e.target.value)}
                      placeholder="0712 345 678"
                      required
                      autoFocus
                      pattern="[0-9+\s-]{9,16}"
                      title="Enter a valid phone number (9–16 digits)"
                    />
                  </div>

                  {/* Sending Amount (KES) */}
                  <div className="qa-field">
                    <label className="qa-lbl">Amount to Send (KES)</label>
                    <div className="qa-amount-wrap">
                      <span className="qa-amount-pfx">KES</span>
                      <input
                        type="text"
                        inputMode="decimal"
                        className="qa-amount-input qa-amount-input--kes"
                        value={kesAmount}
                        onChange={(e) => setKesAmount(e.target.value)}
                        placeholder="1,000"
                        required
                      />
                    </div>
                  </div>

                  {/* Recipient Destination & Mobile Money */}
                  <div className="qa-field">
                    <label className="qa-lbl">Recipient Mobile Money</label>
                    <div
                      role="radiogroup"
                      aria-label="Recipient country"
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(3, 1fr)",
                        gap: 6,
                        background: "var(--cream)",
                        padding: 3,
                        borderRadius: 10,
                        border: "1px solid var(--border-soft)",
                        marginBottom: 8,
                      }}
                    >
                      {(
                        [
                          { id: "ET", flag: "🇪🇹" },
                          { id: "SO", flag: "🇸🇴" },
                          { id: "KE", flag: "🇰🇪" },
                        ] as const
                      ).map((c) => {
                        const data = PROVIDERS_BY_COUNTRY[c.id];
                        const isSelected = sendCountry === c.id;
                        return (
                          <button
                            key={c.id}
                            type="button"
                            role="radio"
                            aria-checked={isSelected}
                            onClick={() => selectSendCountry(c.id)}
                            style={{
                              padding: "6px 2px",
                              fontSize: 11.5,
                              fontWeight: isSelected ? 700 : 500,
                              borderRadius: 7,
                              border: "none",
                              cursor: "pointer",
                              transition: "background 0.15s ease, color 0.15s ease, box-shadow 0.15s ease",
                              background: isSelected
                                ? "linear-gradient(180deg, #F5D770 0%, #D8A928 100%)"
                                : "transparent",
                              color: isSelected ? "#07160F" : "var(--muted)",
                              boxShadow: isSelected
                                ? "0 2px 6px rgba(240, 204, 88, 0.35)"
                                : "none",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              gap: 4,
                            }}
                          >
                            <span>{c.flag}</span>
                            <span>{data.providers[0]}</span>
                          </button>
                        );
                      })}
                    </div>

                    <input
                      type="tel"
                      className="input"
                      value={sendRecipient}
                      onChange={(e) => setSendRecipient(e.target.value)}
                      placeholder={`Recipient ${recipientProvider} Number`}
                      required
                      pattern="[0-9+\s-]{9,16}"
                      title="Enter a valid phone number (9–16 digits)"
                    />

                    {numKes > 0 && (
                      <div className="qa-hint" style={{ marginTop: 6 }}>
                        <div className="qa-hint-content">
                          <span className="qa-hint-label">Recipient receives:</span>
                          <span className="qa-hint-value">
                            {sendCountry === "ET" ? `${num(Math.round(numKes * rate.kesEtb))} ETB` : sendCountry === "SO" ? `${num(Math.round(numKes * rate.kesSos))} SOS` : `KES ${num(numKes)}`} ({recipientProvider})
                          </span>
                          <span className="qa-hint-sub">· 0% fee via YeboBank</span>
                          {sendCountry !== "KE" && (
                            <span className="qa-hint-sub">
                              · 1 KES ≈ {sendCountry === "ET" ? `${rate.kesEtb.toFixed(3)} ETB` : `${num(Math.round(rate.kesSos * 10) / 10)} SOS`} (live)
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Compact Anti-Scam Advisory & Agreement */}
                  <div className="qa-advisory-compact">
                    <div className="qa-advisory-note">
                      <i className="ti ti-shield-alert" />
                      <span><strong>Self-service only:</strong> YeboBank staff will never call to direct a transfer. Stop if someone is rushing you.</span>
                    </div>
                    <label className="qa-agreement-label">
                      <input
                        type="checkbox"
                        className="qa-agreement-checkbox"
                        checked={sendAgreed}
                        onChange={(e) => setSendAgreed(e.target.checked)}
                        required
                      />
                      <span>I&apos;m sending to someone I know and trust</span>
                    </label>
                  </div>
                </>
              )}

              {/* SAVINGS */}
              {activeTab === "savings" && (
                <>
                  <div className="qa-field">
                    <label className="qa-lbl">Amount to Lock (KES)</label>
                    <div className="qa-amount-wrap">
                      <span className="qa-amount-pfx">KES</span>
                      <input
                        type="text"
                        inputMode="decimal"
                        className="qa-amount-input qa-amount-input--kes"
                        value={kesAmount}
                        onChange={(e) => setKesAmount(e.target.value)}
                        placeholder="1,000"
                        required
                        autoFocus
                      />
                    </div>
                    {numKes > 0 && (
                      <div className="qa-hint">
                        <div className="qa-hint-content">
                          <span className="qa-hint-label">You lock:</span>
                          <span className="qa-hint-value">{num(sats)} sats</span>
                          <span className="qa-hint-sub">· interest simulated</span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="qa-field">
                    <label className="qa-lbl">Lock Duration</label>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(4, 1fr)",
                        gap: 8,
                        background: "var(--cream)",
                        padding: 4,
                        borderRadius: 12,
                        border: "1px solid var(--border-soft)",
                      }}
                    >
                      {[1, 2, 3, 5].map((yrs) => {
                        const isSelected = lockYears === yrs;
                        return (
                          <button
                            key={yrs}
                            type="button"
                            onClick={() => setLockYears(yrs)}
                            style={{
                              padding: "9px 0",
                              fontSize: 13,
                              fontWeight: isSelected ? 700 : 500,
                              fontFamily: "var(--font-mono)",
                              borderRadius: 8,
                              border: "none",
                              cursor: "pointer",
                              transition: "all 0.15s ease",
                              background: isSelected
                                ? "linear-gradient(180deg, #F5D770 0%, #D8A928 100%)"
                                : "transparent",
                              color: isSelected ? "#07160F" : "var(--muted)",
                              boxShadow: isSelected
                                ? "0 2px 8px rgba(240, 204, 88, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.4)"
                                : "none",
                              transform: isSelected ? "translateY(-1px)" : "none",
                            }}
                          >
                            {yrs} {yrs === 1 ? "yr" : "yrs"}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}

              {/* M-PESA DEPOSIT */}
              {activeTab === "mpesa" && (
                <>
                  <div className="qa-field">
                    <label className="qa-lbl">Deposit Amount (KES)</label>
                    <div className="qa-amount-wrap">
                      <span className="qa-amount-pfx">KES</span>
                      <input
                        type="text"
                        inputMode="decimal"
                        className="qa-amount-input qa-amount-input--kes"
                        value={kesAmount}
                        onChange={(e) => setKesAmount(e.target.value)}
                        placeholder="500"
                        required
                        autoFocus
                      />
                    </div>
                    {numKes > 0 && (
                      <div className="qa-hint">
                        <div className="qa-hint-content">
                          <span className="qa-hint-label">You receive:</span>
                          <span className="qa-hint-value">{num(sats)} sats</span>
                          <span className="qa-hint-sub">credited instantly</span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="qa-field">
                    <label className="qa-lbl">Safaricom Phone Number</label>
                    <input
                      type="tel"
                      className="input"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0712 345 678"
                      required
                    />
                  </div>
                </>
              )}

              {/* CHAMA */}
              {activeTab === "chama" && (
                <>
                  <div className="qa-field">
                    <label className="qa-lbl">Chama Name or Invite Code</label>
                    <input
                      type="text"
                      className="input"
                      value={chamaName}
                      onChange={(e) => setChamaName(e.target.value)}
                      placeholder="Umoja Savings Circle"
                      required
                      autoFocus
                    />
                  </div>
                  <div className="qa-field">
                    <label className="qa-lbl">Monthly Share (KES)</label>
                    <div className="qa-amount-wrap">
                      <span className="qa-amount-pfx">KES</span>
                      <input
                        type="text"
                        inputMode="decimal"
                        className="qa-amount-input qa-amount-input--kes"
                        value={kesAmount}
                        onChange={(e) => setKesAmount(e.target.value)}
                        placeholder="1,000"
                        required
                      />
                    </div>
                    {numKes > 0 && (
                      <div className="qa-hint">
                        <div className="qa-hint-content">
                          <span className="qa-hint-label">Monthly share:</span>
                          <span className="qa-hint-value">{num(sats)} sats</span>
                          <span className="qa-hint-sub">per cycle</span>
                        </div>
                      </div>
                    )}
                  </div>
                </>
              )}

              {/* LIGHTNING */}
              {activeTab === "lightning" && (
                <>
                  <div className="qa-field">
                    <label className="qa-lbl">Recipient Address / Invoice</label>
                    <input
                      type="text"
                      className="input"
                      value={lightningDest}
                      onChange={(e) => setLightningDest(e.target.value)}
                      placeholder="user@yebobank.com"
                      required
                      autoFocus
                    />
                  </div>
                  <div className="qa-field">
                    <label className="qa-lbl">Amount (Sats)</label>
                    <div className="qa-amount-wrap">
                      <input
                        type="number"
                        className="qa-amount-input"
                        value={satsAmount}
                        onChange={(e) => setSatsAmount(e.target.value)}
                        placeholder="10,000"
                        required
                      />
                    </div>
                    {Number(satsAmount) > 0 && (
                      <div className="qa-hint">
                        <div className="qa-hint-content">
                          <span className="qa-hint-label">Recipient receives:</span>
                          <span className="qa-hint-value">KES {num(Math.round(Number(satsAmount) * rate.kesPerSat), 2)}</span>
                          <span className="qa-hint-sub">equivalent at market rate</span>
                        </div>
                      </div>
                    )}
                  </div>
                </>
              )}

              {/* AGENT */}
              {activeTab === "agent" && (
                <>
                  <div className="qa-field">
                    <label className="qa-lbl">Cash Amount to Deposit (KES)</label>
                    <div className="qa-amount-wrap">
                      <span className="qa-amount-pfx">KES</span>
                      <input
                        type="text"
                        inputMode="decimal"
                        className="qa-amount-input qa-amount-input--kes"
                        value={kesAmount}
                        onChange={(e) => setKesAmount(e.target.value)}
                        placeholder="2,000"
                        required
                        autoFocus
                      />
                    </div>
                    {numKes > 0 && (
                      <div className="qa-hint">
                        <div className="qa-hint-content">
                          <span className="qa-hint-label">Deposit voucher:</span>
                          <span className="qa-hint-value">{num(sats)} sats</span>
                          <span className="qa-hint-sub">credited to account</span>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="qa-field">
                    <label className="qa-lbl">Your Phone Number</label>
                    <input
                      type="tel"
                      className="input"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0712 345 678"
                      required
                    />
                  </div>
                </>
              )}

              {/* INVEST */}
              {activeTab === "invest" && (
                <>
                  <div className="qa-field">
                    <label className="qa-lbl">Allocation Amount (KES)</label>
                    <div className="qa-amount-wrap">
                      <span className="qa-amount-pfx">KES</span>
                      <input
                        type="text"
                        inputMode="decimal"
                        className="qa-amount-input qa-amount-input--kes"
                        value={kesAmount}
                        onChange={(e) => setKesAmount(e.target.value)}
                        placeholder="50,000"
                        required
                        autoFocus
                      />
                    </div>
                    {numKes > 0 && (
                      <div className="qa-hint">
                        <div className="qa-hint-content">
                          <span className="qa-hint-label">Allocation:</span>
                          <span className="qa-hint-value">{num(sats)} sats</span>
                          <span className="qa-hint-sub">into productive real assets</span>
                        </div>
                      </div>
                    )}
                  </div>
                </>
              )}

              {/* 3D Action Button */}
              {(() => {
                const isSendDisabled =
                  activeTab === "send" &&
                  (!sendAgreed || numKes <= 0 || !senderPhone.trim() || !sendRecipient.trim());
                return (
                  <button
                    type="submit"
                    className="btn btn-gold"
                    disabled={isSendDisabled}
                    style={{
                      width: "100%",
                      padding: "14px",
                      fontWeight: 700,
                      fontSize: 15,
                      marginTop: 6,
                      borderRadius: 12,
                      boxShadow: !isSendDisabled
                        ? "0 4px 16px rgba(240, 204, 88, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.4)"
                        : "none",
                      opacity: isSendDisabled ? 0.45 : 1,
                      cursor: isSendDisabled ? "not-allowed" : "pointer",
                      transition: "opacity 0.2s ease, box-shadow 0.2s ease",
                    }}
                  >
                    {activeTab === "send"
                      ? `Debit M-Pesa & Send ${numKes > 0 ? `KES ${num(numKes)}` : ""}`
                      : currentMeta.buttonLabel}
                  </button>
                );
              })()}
            </form>
          )}

          {phase === "processing" && (
            <div style={{ textAlign: "center", padding: "34px 10px" }}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  border: "3px solid var(--border-soft)",
                  borderTopColor: "var(--gold)",
                  borderRadius: "50%",
                  animation: "spin 0.8s linear infinite",
                  margin: "0 auto 16px",
                }}
              />
              <h4 style={{ fontFamily: "var(--font-display)", fontSize: 17, margin: "0 0 6px" }}>
                {activeTab === "send"
                  ? `Debiting M-Pesa (${senderPhone})…`
                  : `Processing ${currentMeta.title}…`}
              </h4>
              <p style={{ fontSize: 13, color: "var(--muted)", margin: 0 }}>
                {activeTab === "send"
                  ? `Routing zero-cost conversion to ${sendRecipient} (${recipientProvider}) over YeboBank rails`
                  : "Securing transaction on Bitcoin settlement rails"}
              </p>
            </div>
          )}

          {phase === "success" && (
            <div style={{ textAlign: "center", padding: "24px 10px" }}>
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: "50%",
                  background: "rgba(28, 180, 96, 0.15)",
                  border: "1px solid rgba(28, 180, 96, 0.3)",
                  color: "var(--emerald-deep)",
                  display: "grid",
                  placeItems: "center",
                  fontSize: 26,
                  margin: "0 auto 14px",
                  boxShadow: "0 4px 16px rgba(28, 180, 96, 0.2)",
                }}
              >
                <i className="ti ti-check" />
              </div>
              <h4 style={{ fontFamily: "var(--font-display)", fontSize: 19, margin: "0 0 6px" }}>Done</h4>
              <p style={{ fontSize: 13.5, color: "var(--muted)", margin: "0 0 20px" }}>{statusMessage}</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <button
                  className="btn btn-gold"
                  onClick={handleNavigateToApp}
                  style={{
                    width: "100%",
                    padding: "13px",
                    fontWeight: 700,
                    borderRadius: 12,
                    boxShadow: "0 4px 14px rgba(240, 204, 88, 0.3)",
                  }}
                >
                  Open Member Dashboard →
                </button>
                <button
                  className="btn btn-ghost"
                  onClick={() => setPhase("input")}
                  style={{ width: "100%", padding: "11px", borderRadius: 12 }}
                >
                  New Transaction
                </button>
              </div>
            </div>
          )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}


