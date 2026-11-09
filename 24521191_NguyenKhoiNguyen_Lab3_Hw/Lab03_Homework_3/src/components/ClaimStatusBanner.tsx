import React from 'react';
import { ClaimState } from '../types/arena';
import styles from './ClaimStatusBanner.module.css';

interface ClaimStatusBannerProps {
  claimState: ClaimState;
  onReset?: () => void;
}

export const ClaimStatusBanner: React.FC<ClaimStatusBannerProps> = ({ claimState, onReset }) => {
  const { status, message } = claimState;

  const getStyle = () => {
    switch (status) {
      case 'PENDING':
        return styles.bannerPending;
      case 'CONFIRMED':
        return styles.bannerConfirmed;
      case 'ROLLED_BACK':
        return styles.bannerRolledBack;
      case 'ERROR':
        return styles.bannerError;
      default:
        return styles.bannerIdle;
    }
  };

  const isAlert = status === 'ERROR' || status === 'ROLLED_BACK';

  return (
    <div
      className={`${styles.banner} ${getStyle()}`}
      role={isAlert ? 'alert' : 'status'}
      aria-live={isAlert ? 'assertive' : 'polite'}
    >
      <div>
        <span>{message}</span>
      </div>
      {onReset && (
        <button
          type="button"
          className={styles.resetBtn}
          onClick={onReset}
          aria-label="Đặt lại toàn bộ kho hàng Airdrop về trạng thái ban đầu"
        >
          🔄 Đặt lại kho hàng
        </button>
      )}
    </div>
  );
};
