import React, { useState, useMemo, useId } from 'react';
import { PubgVnSquadStanding } from '../types/arena';
import { getDerivedStandings, SortField, SortOrder } from '../utils/leaderboard';
import styles from './PvsLeaderboard.module.css';

interface PvsLeaderboardProps {
  standings: PubgVnSquadStanding[];
}

export const PvsLeaderboard: React.FC<PvsLeaderboardProps> = ({ standings }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [minKills, setMinKills] = useState<number>(0);
  const [sortField, setSortField] = useState<SortField>('rank');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');

  const searchId = useId();
  const minKillsId = useId();
  const sortFieldId = useId();

  // Pure synchronous render derivation - no redundant useEffect or secondary render passes
  const visibleStandings = useMemo(() => {
    return getDerivedStandings(standings, {
      searchQuery,
      minKills,
      sortField,
      sortOrder,
    });
  }, [standings, searchQuery, minKills, sortField, sortOrder]);

  return (
    <section className={styles.leaderboardCard} aria-labelledby="leaderboard-heading">
      <div className={styles.headerRow}>
        <h2 id="leaderboard-heading" className={styles.title}>
          🏆 Bảng xếp hạng PVS Vietnam Championship
        </h2>
      </div>

      <div className={styles.controlsRow}>
        <div className={styles.controlGroup}>
          <label htmlFor={searchId} className={styles.controlLabel}>
            Tìm kiếm đội tuyển
          </label>
          <input
            id={searchId}
            type="search"
            className={styles.input}
            placeholder="Tên đội hoặc tag (vd: CES, TE)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className={styles.controlGroup}>
          <label htmlFor={minKillsId} className={styles.controlLabel}>
            Điểm hạ gục tối thiểu ({minKills})
          </label>
          <input
            id={minKillsId}
            type="number"
            min={0}
            max={200}
            className={styles.input}
            value={minKills}
            onChange={(e) => setMinKills(Math.max(0, parseInt(e.target.value, 10) || 0))}
          />
        </div>

        <div className={styles.controlGroup}>
          <label htmlFor={sortFieldId} className={styles.controlLabel}>
            Sắp xếp theo
          </label>
          <select
            id={sortFieldId}
            className={styles.select}
            value={`${sortField}-${sortOrder}`}
            onChange={(e) => {
              const [field, order] = e.target.value.split('-') as [SortField, SortOrder];
              setSortField(field);
              setSortOrder(order);
            }}
          >
            <option value="rank-asc">Thứ hạng (Cao → Thấp)</option>
            <option value="totalPoints-desc">Tổng điểm (Nhiều nhất)</option>
            <option value="killPts-desc">Điểm Kill (Nhiều nhất)</option>
            <option value="recordedWWCDCount-desc">Số trận Top 1 WWCD</option>
          </select>
        </div>
      </div>

      <div
        className={styles.tableWrapper}
        tabIndex={0}
        role="region"
        aria-label="Bảng điểm chi tiết các đội tuyển PVS"
      >
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">Hạng</th>
              <th scope="col">Đội tuyển</th>
              <th scope="col">WWCD</th>
              <th scope="col">Điểm Hạng</th>
              <th scope="col">Điểm Kill</th>
              <th scope="col">Tổng Điểm</th>
            </tr>
          </thead>
          <tbody>
            {visibleStandings.length > 0 ? (
              visibleStandings.map((team) => (
                <tr key={team.squadId} className={styles.row}>
                  <td>
                    <span
                      className={`${styles.rankBadge} ${
                        team.rank === 1
                          ? styles.rank1
                          : team.rank === 2
                          ? styles.rank2
                          : team.rank === 3
                          ? styles.rank3
                          : ''
                      }`}
                    >
                      {team.rank}
                    </span>
                  </td>
                  <td>
                    <span className={styles.squadName}>{team.squadName}</span>
                    <span className={styles.squadTag}>{team.tag}</span>
                  </td>
                  <td>{team.recordedWWCDCount}</td>
                  <td>{team.placementPoints}</td>
                  <td>{team.killPts}</td>
                  <td className={styles.totalHighlight}>{team.totalPoints}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className={styles.emptyMessage}>
                  Không tìm thấy đội tuyển nào phù hợp với bộ lọc hiện tại.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className={styles.statusSummary} role="status">
        Đang hiển thị {visibleStandings.length} / {standings.length} đội tuyển.
      </p>
    </section>
  );
};
