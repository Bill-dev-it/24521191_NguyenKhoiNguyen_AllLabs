import React from 'react';
import { AirdropPhase } from '../types/arena';
import { formatCountdown } from '../utils/formatters';
import styles from './AirdropCountdown.module.css';

interface AirdropCountdownProps {
  remainingMs: number;
  phase: AirdropPhase;
  onJumpLive?: () => void;
  onResetTimer?: () => void;
}

export const AirdropCountdown: React.FC<AirdropCountdownProps> = ({
  remainingMs,
  phase,
  onJumpLive,
  onResetTimer,
}) => {
  const { days, hours, minutes, seconds } = formatCountdown(remainingMs);

  const getPhaseClass = () => {
    switch (phase) {
      case 'AIRDROP_LIVE':
        return styles.phaseLive;
      case 'LOOTED_OUT':
        return styles.phaseLooted;
      case 'EXPIRED':
        return styles.phaseExpired;
      default:
        return styles.phaseWarmup;
    }
  };

  const getPhaseText = () => {
    switch (phase) {
      case 'AIRDROP_LIVE':
        return '🔥 AIRDROP ĐANG MỞ — TRANH ĐOẠT NGAY';
      case 'LOOTED_OUT':
        return '📦 HẾT HÀNG — TẤT CẢ VẬT PHẨM ĐÃ ĐƯỢC NHẬN';
      case 'EXPIRED':
        return '⏳ ĐÃ HẾT HẠN — SỰ KIỆN KẾT THÚC';
      default:
        return '⚡ ĐANG KHỞI ĐỘNG — CHỜ TIẾP TẾ AIRDROP';
    }
  };

  return (
    <section className={styles.countdownCard} aria-labelledby="countdown-title">
      <div className={`${styles.phaseBadge} ${getPhaseClass()}`} role="status">
        {getPhaseText()}
      </div>

      <h2 id="countdown-title" className={styles.title}>
        Thời Gian Mở Hòm Tiếp Tế KRAFTON
      </h2>
      <p className={styles.subtitle}>
        Đồng hồ thời gian thực chống lệch nhịp (Zero-drift Wall Clock) đồng bộ trực tiếp với máy chủ PVS.
      </p>

      <div className={styles.timerGrid} aria-label="Thời gian đếm ngược còn lại">
        <div className={styles.timeBox}>
          <span className={styles.timeValue}>{days}</span>
          <span className={styles.timeLabel}>Ngày</span>
        </div>
        <div className={styles.timeBox}>
          <span className={styles.timeValue}>{hours}</span>
          <span className={styles.timeLabel}>Giờ</span>
        </div>
        <div className={styles.timeBox}>
          <span className={styles.timeValue}>{minutes}</span>
          <span className={styles.timeLabel}>Phút</span>
        </div>
        <div className={styles.timeBox}>
          <span className={styles.timeValue}>{seconds}</span>
          <span className={styles.timeLabel}>Giây</span>
        </div>
      </div>

      <div className={styles.timerControls}>
        {onJumpLive && (
          <button
            type="button"
            className={styles.controlButton}
            onClick={onJumpLive}
            aria-label="Mô phỏng đếm ngược về 0 để mở Airdrop ngay"
          >
            ⏩ Mở Airdrop ngay (Test Live)
          </button>
        )}
        {onResetTimer && (
          <button
            type="button"
            className={styles.controlButton}
            onClick={onResetTimer}
            aria-label="Đặt lại thời gian đếm ngược ban đầu"
          >
            🔄 Đặt lại đồng hồ (24 Giờ)
          </button>
        )}
      </div>
    </section>
  );
};
