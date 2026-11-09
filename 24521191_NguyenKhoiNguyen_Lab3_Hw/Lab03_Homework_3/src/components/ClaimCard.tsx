import React from 'react';
import { PubgCareDrop } from '../types/arena';
import { formatVndCurrency } from '../utils/formatters';
import styles from './ClaimCard.module.css';

interface ClaimCardProps {
  item: PubgCareDrop;
  isPending: boolean;
  onClaim: (itemId: string, forceConflict?: boolean) => void;
}

export const ClaimCard: React.FC<ClaimCardProps> = ({ item, isPending, onClaim }) => {
  const isOutOfStock = item.remainingStock <= 0;

  return (
    <article className={styles.card} aria-labelledby={`title-${item.id}`}>
      {item.badgeLabel && <div className={styles.badge}>{item.badgeLabel}</div>}

      <div className={styles.header}>
        <h3 id={`title-${item.id}`} className={styles.title}>
          {item.title}
        </h3>
        <p className={styles.description}>{item.description}</p>
      </div>

      <div>
        <div className={styles.metaRow}>
          <div>
            <span className={styles.priceLabel}>Giá niêm yết</span>
            <div className={styles.price}>{formatVndCurrency(item.priceVnd)}</div>
          </div>
          <div className={styles.stock}>
            <span>Tồn kho:</span>
            <span
              className={`${styles.stockCount} ${isOutOfStock ? styles.stockEmpty : ''}`}
            >
              {item.remainingStock} / {item.initialStock}
            </span>
          </div>
        </div>

        <div className={styles.actionsRow}>
          <button
            type="button"
            className={styles.claimButton}
            onClick={() => onClaim(item.id, false)}
            disabled={isPending || isOutOfStock}
            aria-busy={isPending}
          >
            {isPending ? '⏳ Đang xử lý claim...' : isOutOfStock ? '❌ Đã hết hàng' : '🎁 Nhận Airdrop Ngay'}
          </button>

          <button
            type="button"
            className={styles.conflictButton}
            onClick={() => onClaim(item.id, true)}
            disabled={isPending || isOutOfStock}
            aria-label={`Mô phỏng lỗi 409 Conflict cho ${item.title}`}
          >
            ⚠️ Test mô phỏng 409 Conflict (Rollback)
          </button>
        </div>
      </div>
    </article>
  );
};
