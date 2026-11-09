import React, { useState, useMemo, useCallback } from 'react';
import { usePubgAirdropTimer } from './hooks/usePubgAirdropTimer';
import { useOptimisticClaims } from './hooks/useOptimisticClaims';
import { AirdropCountdown } from './components/AirdropCountdown';
import { ClaimCard } from './components/ClaimCard';
import { ClaimStatusBanner } from './components/ClaimStatusBanner';
import { PvsLeaderboard } from './components/PvsLeaderboard';
import { INITIAL_TARGET_EPOCH_MS, INITIAL_PVS_STANDINGS } from './data/arenaFixtures';
import { AirdropPhase } from './types/arena';
import styles from './App.module.css';

export default function App(): React.ReactElement {
  const [targetEpochMs, setTargetEpochMs] = useState<number>(INITIAL_TARGET_EPOCH_MS);

  const { remainingMs, isExpired } = usePubgAirdropTimer(targetEpochMs);
  const { drops, claimState, handleClaim, resetAll, isItemPending } = useOptimisticClaims();

  // Phase computation: WARMUP -> AIRDROP_LIVE -> LOOTED_OUT -> EXPIRED
  const currentPhase: AirdropPhase = useMemo(() => {
    const totalRemainingStock = drops.reduce((acc, item) => acc + item.remainingStock, 0);

    if (totalRemainingStock <= 0) {
      return 'LOOTED_OUT';
    }
    if (isExpired) {
      return 'AIRDROP_LIVE';
    }
    return 'WARMUP';
  }, [drops, isExpired]);

  const handleJumpLive = useCallback(() => {
    setTargetEpochMs(Date.now() - 1000); // 1s in the past to trigger live
  }, []);

  const handleResetTimer = useCallback(() => {
    setTargetEpochMs(Date.now() + 24 * 60 * 60 * 1000);
  }, []);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.brandBadge}>KRAFTON × PUBG ESPORTS VIETNAM</div>
        <h1 className={styles.mainTitle}>
          PVS Championship & <span className={styles.gradientText}>Airdrop Arena</span>
        </h1>
        <p className={styles.subtitle}>
          Hệ thống đồng hồ Airdrop thời gian thực, tranh đoạt trang bị độc quyền và Bảng xếp hạng PVS 2026.
        </p>
      </header>

      <main>
        {/* Stage 3: Airdrop Countdown */}
        <AirdropCountdown
          remainingMs={remainingMs}
          phase={currentPhase}
          onJumpLive={handleJumpLive}
          onResetTimer={handleResetTimer}
        />

        {/* Claim Feedback Banner */}
        <ClaimStatusBanner claimState={claimState} onReset={resetAll} />

        {/* Stage 4: Inventory Claim Cards */}
        <section aria-labelledby="inventory-heading">
          <h2 id="inventory-heading" className="sr-only">
            Danh mục vật phẩm tiếp tế Airdrop
          </h2>
          <div className={styles.gridTwoCol}>
            {drops.map((item) => (
              <ClaimCard
                key={item.id}
                item={item}
                isPending={isItemPending(item.id)}
                onClaim={handleClaim}
              />
            ))}
          </div>
        </section>

        {/* Stage 5: PVS Standings */}
        <PvsLeaderboard standings={INITIAL_PVS_STANDINGS} />
      </main>

      <footer className={styles.footer}>
        <p>
          Thực hiện bởi <strong>Nguyễn Khởi Nguyên</strong> (MSSV: <strong>24521191</strong>) — MSIS207 Phát triển ứng dụng Web — Lab 03 Homework 3.
        </p>
      </footer>
    </div>
  );
}
