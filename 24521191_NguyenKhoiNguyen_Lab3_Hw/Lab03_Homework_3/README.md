# Lab 03 — Homework 3: KRAFTON x PUBG Vietnam Championship & Airdrop Arena

**Môn học:** Phát triển ứng dụng Web (MSIS207) — Lab 03  
**Sinh viên:** Nguyễn Khôi Nguyên — **MSSV:** 24521191  
**Công nghệ:** React 19, TypeScript, Vite, CSS Modules, Vitest, Testing Library, oxlint  
**Repository:** `Bill-dev-it/24521191_NguyenKhoiNguyen_AllLabs` (`main`)  
**Thư mục làm việc:** `24521191_NguyenKhoiNguyen_Lab3_Hw/Lab03_Homework_3/`

---

## 1. Giới thiệu Dự án

Ứng dụng **PVS Championship & Airdrop Arena** mô phỏng hệ thống phát thưởng sự kiện trực tiếp giải đấu PUBG Vietnam Series (PVS 2026), kết hợp giữa đồng hồ đếm ngược mở Airdrop thời gian thực và Bảng xếp hạng các đội tuyển chuyên nghiệp.

### Các tính năng cốt lõi:
1. **Đồng hồ đếm ngược Zero-Drift Anti-Throttling:**
   - Tính toán dựa trên mốc thời gian tuyệt đối (Wall-clock target epoch ms: `Math.max(0, targetEpochMs - Date.now())`), hoàn toàn không bị trôi thời gian hay tích lũy độ trễ.
   - Tự động bắt sự kiện `document.visibilitychange` và `window.focus` để tái đồng bộ ngay lập tức khi người dùng chuyển lại tab sau khi bị trình duyệt đóng băng (throttled).
2. **Hệ thống Optimistic Claim & Xử lý Xung đột 409 Conflict:**
   - Khóa đồng bộ chống click lặp (`inFlightLockRef`) ngăn chặn trừ trùng số lượng tồn kho khi người dùng nhấn liên tục.
   - Trừ kho tức thì trên giao diện (Optimistic UI) trước khi yêu cầu mạng hoàn tất.
   - Tự động hoàn tác (Rollback) về số lượng tồn kho chính xác từ máy chủ khi gặp phản hồi mô phỏng `409 Conflict` kèm thông báo `role="alert"`.
3. **Bảng xếp hạng PVS Vietnam Championship:**
   - 4 đội tuyển: Cerberus Esports (CES), The Expendables (TE), Roy Esports (RE), All Gamers Global (AGG).
   - Tự động tính tổng điểm (`placementPoints + killPts`) và xếp hạng theo tiêu chí phân định hòa (Deterministic Tie-Breaker): Tổng điểm ↓ → Số trận WWCD ↓ → Điểm Kill ↓ → Điểm Hạng ↓ → Tên đội tuyển ↑.
   - Tìm kiếm đội tuyển theo tên/tag (không phân biệt hoa thường) và lọc theo ngưỡng điểm hạ gục tối thiểu.
   - Dữ liệu được tính toán thuần túy trong render phase (`useMemo`), đảm bảo tính bất biến của mảng gốc.
4. **Khả năng tiếp cận (Accessibility - WCAG 2.2 AA) & Responsive:**
   - Điều hướng bàn phím hoàn chỉnh, focus-visible nổi bật.
   - Thông báo thay đổi trạng thái với `aria-live="polite"` và `role="alert"`.
   - Bố cục co giãn mượt mà từ màn hình di động nhỏ 320px, 375px đến máy tính bảng và màn hình máy tính lớn, không gây tràn ngang tài liệu.

---

## 2. Hướng dẫn Cài đặt & Chạy ứng dụng

```bash
# 1. Di chuyển vào thư mục dự án
cd "24521191_NguyenKhoiNguyen_Lab3_Hw/Lab03_Homework_3"

# 2. Cài đặt các gói phụ thuộc (nếu chưa cài)
npm install

# 3. Chạy môi trường phát triển (Dev server)
npm run dev

# 4. Kiểm tra mã nguồn với linter (oxlint)
npm run lint

# 5. Chạy bộ kiểm thử tự động (Vitest)
npm run test

# 6. Đóng gói ứng dụng cho môi trường production
npm run build
```

---

## 3. Kết quả Kiểm thử & Đánh giá Chất lượng

- **Linter (`oxlint`):** `0 warnings, 0 errors` trên toàn bộ 20 files.
- **Unit & Integration Tests (`vitest`):** **26/26 tests passed** (100% assertions green qua 5 files test: domain, timer, claims, leaderboard, App).
- **Production Bundle (`vite build`):** Đóng gói thành công, dung lượng gzip chỉ ~75.07 kB.

---

## 4. Tài liệu AI Failure Audit

Báo cáo phân tích chi tiết các lỗi mã nguồn do AI tạo ra và giải pháp kỹ thuật thực tế được trình bày đầy đủ tại:
📄 [`AI_FAILURE_AUDIT.md`](./AI_FAILURE_AUDIT.md)

Các lỗi phân tích bao gồm:
1. `e284f85`: Clock Desynchronization & Cumulative Drift from Throttled Relative Interval Timers.
2. `9b0ce76`: Missing In-Flight Claim Deduplication Causing Double Stock Decrement.
3. `9b0ce76`: Incomplete Rollback State on 409 Conflict Leaving Stale Optimistic UI & Trapped Lock.
4. `4b52ccf`: In-Place Array Mutation in Sorting Leaderboard Breaking React Memoization.
