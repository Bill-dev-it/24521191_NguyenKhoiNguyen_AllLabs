import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import App from './App';
import { claimService } from './services/claimService';

describe('Lab 03 HW3 — PVS Championship & Airdrop Arena Integration', () => {
  beforeEach(() => {
    claimService.reset();
    claimService.setSimulatedLatency(0); // instant in tests for fast deterministic runs
  });

  it('renders application header and initial WARMUP countdown phase', () => {
    render(<App />);

    expect(screen.getByText(/KRAFTON × PUBG ESPORTS VIETNAM/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: /PVS Championship/i })).toBeInTheDocument();

    // Initial phase should be WARMUP
    expect(screen.getByText(/ĐANG KHỞI ĐỘNG — CHỜ TIẾP TẾ AIRDROP/i)).toBeInTheDocument();
  });

  it('transitions to AIRDROP_LIVE when countdown expires or Test Live button clicked', async () => {
    render(<App />);

    const jumpButton = screen.getByRole('button', { name: /Mô phỏng đếm ngược về 0/i });
    act(() => {
      fireEvent.click(jumpButton);
    });

    expect(screen.getByText(/AIRDROP ĐANG MỞ — TRANH ĐOẠT NGAY/i)).toBeInTheDocument();
  });

  it('displays VIP Pass and G-Coin Crate claim cards with VND price and initial stock', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 3, name: /PVS Finals VIP Pass \+ 5,000 G-Coin/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: /PVS Championship G-Coin Crate/i })).toBeInTheDocument();

    // Currency formatting check
    expect(screen.getByText(/450\.000/)).toBeInTheDocument();
    expect(screen.getByText(/150\.000/)).toBeInTheDocument();
  });

  it('claims an item successfully with optimistic decrement and confirmation message', async () => {
    render(<App />);

    const claimButtons = screen.getAllByRole('button', { name: /Nhận Airdrop Ngay/i });
    const vipClaimBtn = claimButtons[0];

    await act(async () => {
      fireEvent.click(vipClaimBtn);
    });

    // Stock decremented from 5 to 4
    expect(screen.getByText(/4 \/ 5/)).toBeInTheDocument();
    expect(screen.getByText(/Nhận vật phẩm Airdrop thành công!/i)).toBeInTheDocument();
  });

  it('handles simulated 409 Conflict with rollback to authoritative stock and error alert', async () => {
    render(<App />);

    const conflictButtons = screen.getAllByRole('button', { name: /409 Conflict/i });
    const vipConflictBtn = conflictButtons[0];

    await act(async () => {
      fireEvent.click(vipConflictBtn);
    });

    // Stock should be rolled back to 5 / 5
    expect(screen.getByText(/5 \/ 5/)).toBeInTheDocument();
    const alert = screen.getByRole('alert');
    expect(alert).toHaveTextContent(/409 Conflict/i);
  });

  it('renders PVS Leaderboard and filters squads by search query', () => {
    render(<App />);

    // Table headers
    expect(screen.getByRole('columnheader', { name: /Đội tuyển/i })).toBeInTheDocument();
    expect(screen.getByRole('columnheader', { name: /Tổng Điểm/i })).toBeInTheDocument();

    // 4 initial squads
    expect(screen.getByText('Cerberus Esports')).toBeInTheDocument();
    expect(screen.getByText('The Expendables')).toBeInTheDocument();
    expect(screen.getByText('Roy Esports')).toBeInTheDocument();
    expect(screen.getByText('All Gamers Global')).toBeInTheDocument();

    // Search for "CES"
    const searchInput = screen.getByRole('searchbox');
    fireEvent.change(searchInput, { target: { value: 'CES' } });

    expect(screen.getByText('Cerberus Esports')).toBeInTheDocument();
    expect(screen.queryByText('The Expendables')).not.toBeInTheDocument();
  });

  it('filters leaderboard by minimum kill threshold and sorts correctly', () => {
    render(<App />);

    const minKillInput = screen.getByLabelText(/Điểm hạ gục tối thiểu/i);
    fireEvent.change(minKillInput, { target: { value: '70' } });

    // Only CES (76) and TE (71) have >= 70 kills
    expect(screen.getByText('Cerberus Esports')).toBeInTheDocument();
    expect(screen.getByText('The Expendables')).toBeInTheDocument();
    expect(screen.queryByText('Roy Esports')).not.toBeInTheDocument();
    expect(screen.queryByText('All Gamers Global')).not.toBeInTheDocument();
  });

  it('displays student attribution in footer', () => {
    render(<App />);
    expect(screen.getByText(/Nguyễn Khởi Nguyên/i)).toBeInTheDocument();
    expect(screen.getByText(/24521191/i)).toBeInTheDocument();
  });
});
