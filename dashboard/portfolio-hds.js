// Plan H-DS 模拟盘持仓 — 历史最优参数(TP15/SL2/2日) 回溯 + 实时更新
window.PORTFOLIO_HDS = {
  "capital_usd": 2000,
  "open_positions": [
    {
      "ticker": "TCNNF",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-06-08",
      "entry_price": 10.35,
      "allocated_usd": 500,
      "shares": 48.3092,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 8.8,
      "stop_loss": 10.56,
      "max_hold_date": "2026-06-10",
      "daily_prices": {},
      "position_usd": 202.25,
      "unrealized_pnl_usd": 0.0
    },
    {
      "ticker": "TCNNF",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-06-09",
      "entry_price": 10.35,
      "allocated_usd": 500,
      "shares": 48.3092,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 11.9,
      "stop_loss": 10.14,
      "max_hold_date": "2026-06-11",
      "daily_prices": {},
      "position_usd": 206.01,
      "unrealized_pnl_usd": 0.0
    },
    {
      "ticker": "NUVL",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-06-11",
      "entry_price": 123.25,
      "allocated_usd": 500,
      "shares": 4.0568,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 104.76,
      "stop_loss": 125.72,
      "max_hold_date": "2026-06-15",
      "daily_prices": {},
      "position_usd": 209.1,
      "unrealized_pnl_usd": 0.0
    },
    {
      "ticker": "NUVL",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-06-18",
      "entry_price": 123.43,
      "allocated_usd": 500,
      "shares": 4.0509,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 104.92,
      "stop_loss": 125.9,
      "max_hold_date": "2026-06-22",
      "daily_prices": {},
      "position_usd": 213.35,
      "unrealized_pnl_usd": 0.0
    },
    {
      "ticker": "SPXC",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-07-01",
      "entry_price": 245.17,
      "allocated_usd": 500,
      "shares": 2.0394,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 208.39,
      "stop_loss": 250.07,
      "max_hold_date": "2026-07-03",
      "daily_prices": {
        "2026-07-02": {
          "open": 233.25,
          "high": 235.45,
          "low": 221.86,
          "close": 227.74,
          "pnl_pct": 7.11
        }
      },
      "position_usd": 223.39,
      "unrealized_pnl_usd": 15.88
    },
    {
      "ticker": "MVBF",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-07-01",
      "entry_price": 29.01,
      "allocated_usd": 500,
      "shares": 17.2354,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 33.36,
      "stop_loss": 28.43,
      "max_hold_date": "2026-07-03",
      "daily_prices": {
        "2026-07-02": {
          "open": 29.6,
          "high": 29.84,
          "low": 28.82,
          "close": 29.03,
          "pnl_pct": 0.07
        }
      },
      "position_usd": 223.39,
      "unrealized_pnl_usd": 0.16
    },
    {
      "ticker": "QRVO",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-09-17",
      "entry_price": 113.97,
      "allocated_usd": 500,
      "shares": 4.3871,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 131.07,
      "stop_loss": 111.69,
      "max_hold_date": "2026-09-21",
      "daily_prices": {},
      "position_usd": 244.86,
      "unrealized_pnl_usd": 0.0
    }
  ],
  "closed_positions": [
    {
      "ticker": "MU",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-06-02",
      "entry_price": 981.61,
      "allocated_usd": 500,
      "shares": 0.5094,
      "actual_position_usd": 500.03,
      "entry_commission": 1.0,
      "take_profit": 1128.85,
      "stop_loss": 961.98,
      "max_hold_date": "2026-06-04",
      "daily_prices": {
        "2026-06-03": {
          "open": 1078.67,
          "high": 1088.95,
          "low": 1038.18,
          "close": 1079.23,
          "pnl_pct": 9.94
        },
        "2026-06-04": {
          "open": 1006.79,
          "high": 1036.05,
          "low": 971.38,
          "close": 995.69,
          "pnl_pct": 1.43
        }
      },
      "close_date": "2026-06-04",
      "close_price": 995.69,
      "final_pnl_pct": 1.43,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 2.86,
      "position_usd": 200.0
    },
    {
      "ticker": "KLIC",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-06-04",
      "entry_price": 113.13,
      "allocated_usd": 500,
      "shares": 4.4197,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 96.16,
      "stop_loss": 115.39,
      "max_hold_date": "2026-06-08",
      "daily_prices": {
        "2026-06-05": {
          "open": 103.45,
          "high": 104.3,
          "low": 96.91,
          "close": 97.73,
          "pnl_pct": 13.61
        },
        "2026-06-08": {
          "open": 102.53,
          "high": 103.45,
          "low": 99.58,
          "close": 102.06,
          "pnl_pct": 9.79
        }
      },
      "close_date": "2026-06-08",
      "close_price": 102.06,
      "final_pnl_pct": 9.79,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 19.61,
      "position_usd": 200.29
    },
    {
      "ticker": "ADMA",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-06-05",
      "entry_price": 8.21,
      "allocated_usd": 500,
      "shares": 60.9013,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 6.98,
      "stop_loss": 8.37,
      "max_hold_date": "2026-06-09",
      "daily_prices": {
        "2026-06-08": {
          "open": 7.88,
          "high": 8.11,
          "low": 7.88,
          "close": 8.06,
          "pnl_pct": 1.83
        },
        "2026-06-09": {
          "open": 8.09,
          "high": 8.3,
          "low": 8.02,
          "close": 8.12,
          "pnl_pct": 1.1
        }
      },
      "close_date": "2026-06-09",
      "close_price": 8.12,
      "final_pnl_pct": 1.1,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 2.2,
      "position_usd": 200.29
    },
    {
      "ticker": "FLR",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-06-05",
      "entry_price": 50.76,
      "allocated_usd": 500,
      "shares": 9.8503,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 43.15,
      "stop_loss": 51.78,
      "max_hold_date": "2026-06-09",
      "daily_prices": {
        "2026-06-08": {
          "open": 47.58,
          "high": 49.68,
          "low": 47.12,
          "close": 49.52,
          "pnl_pct": 2.44
        },
        "2026-06-09": {
          "open": 49.85,
          "high": 51.55,
          "low": 47.54,
          "close": 49.48,
          "pnl_pct": 2.52
        }
      },
      "close_date": "2026-06-09",
      "close_price": 49.48,
      "final_pnl_pct": 2.52,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 5.05,
      "position_usd": 200.29
    },
    {
      "ticker": "STRS",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-06-08",
      "entry_price": 28.73,
      "allocated_usd": 500,
      "shares": 17.4034,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 24.42,
      "stop_loss": 29.3,
      "max_hold_date": "2026-06-10",
      "daily_prices": {
        "2026-06-09": {
          "open": 22.78,
          "high": 23.22,
          "low": 22.43,
          "close": 23.1,
          "pnl_pct": 15.0
        }
      },
      "close_date": "2026-06-09",
      "close_price": 24.42,
      "final_pnl_pct": 15.0,
      "close_reason": "take_profit",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 30.34,
      "position_usd": 202.25
    },
    {
      "ticker": "STRS",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-06-09",
      "entry_price": 28.73,
      "allocated_usd": 500,
      "shares": 17.4034,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 24.42,
      "stop_loss": 29.3,
      "max_hold_date": "2026-06-11",
      "daily_prices": {
        "2026-06-10": {
          "open": 23.42,
          "high": 23.76,
          "low": 23.02,
          "close": 23.34,
          "pnl_pct": 15.0
        }
      },
      "close_date": "2026-06-10",
      "close_price": 24.42,
      "final_pnl_pct": 15.0,
      "close_reason": "take_profit",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 30.9,
      "position_usd": 206.01
    },
    {
      "ticker": "STRS",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-06-11",
      "entry_price": 28.73,
      "allocated_usd": 500,
      "shares": 17.4034,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 24.42,
      "stop_loss": 29.3,
      "max_hold_date": "2026-06-15",
      "daily_prices": {
        "2026-06-12": {
          "open": 23.31,
          "high": 23.49,
          "low": 23.1,
          "close": 23.22,
          "pnl_pct": 15.0
        }
      },
      "close_date": "2026-06-12",
      "close_price": 24.42,
      "final_pnl_pct": 15.0,
      "close_reason": "take_profit",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 31.36,
      "position_usd": 209.1
    },
    {
      "ticker": "ARCB",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-06-11",
      "entry_price": 173.04,
      "allocated_usd": 500,
      "shares": 2.8895,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 199.0,
      "stop_loss": 169.58,
      "max_hold_date": "2026-06-15",
      "daily_prices": {
        "2026-06-12": {
          "open": 174.3,
          "high": 176.38,
          "low": 171.44,
          "close": 172.73,
          "pnl_pct": -0.18
        },
        "2026-06-15": {
          "open": 172.2,
          "high": 172.48,
          "low": 162.03,
          "close": 163.81,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-06-15",
      "close_price": 169.58,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.18,
      "position_usd": 209.1
    },
    {
      "ticker": "PBHC",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-06-12",
      "entry_price": 15.45,
      "allocated_usd": 500,
      "shares": 32.3625,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 17.77,
      "stop_loss": 15.14,
      "max_hold_date": "2026-06-16",
      "daily_prices": {
        "2026-06-15": {
          "open": 15.88,
          "high": 16.68,
          "low": 15.04,
          "close": 15.04,
          "pnl_pct": -2.01
        }
      },
      "close_date": "2026-06-15",
      "close_price": 15.14,
      "final_pnl_pct": -2.01,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.27,
      "position_usd": 212.23
    },
    {
      "ticker": "ARCB",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-06-12",
      "entry_price": 173.04,
      "allocated_usd": 500,
      "shares": 2.8895,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 147.08,
      "stop_loss": 176.5,
      "max_hold_date": "2026-06-16",
      "daily_prices": {
        "2026-06-15": {
          "open": 172.2,
          "high": 172.48,
          "low": 162.03,
          "close": 163.81,
          "pnl_pct": 5.33
        },
        "2026-06-16": {
          "open": 164.89,
          "high": 166.64,
          "low": 158.94,
          "close": 159.52,
          "pnl_pct": 7.81
        }
      },
      "close_date": "2026-06-16",
      "close_price": 159.52,
      "final_pnl_pct": 7.81,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 16.58,
      "position_usd": 212.23
    },
    {
      "ticker": "MFIN",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-06-15",
      "entry_price": 9.81,
      "allocated_usd": 500,
      "shares": 50.9684,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 8.34,
      "stop_loss": 10.01,
      "max_hold_date": "2026-06-17",
      "daily_prices": {
        "2026-06-16": {
          "open": 9.64,
          "high": 9.83,
          "low": 9.56,
          "close": 9.61,
          "pnl_pct": 2.04
        },
        "2026-06-17": {
          "open": 9.63,
          "high": 9.67,
          "low": 9.22,
          "close": 9.27,
          "pnl_pct": 5.5
        }
      },
      "close_date": "2026-06-17",
      "close_price": 9.27,
      "final_pnl_pct": 5.5,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 11.63,
      "position_usd": 211.39
    },
    {
      "ticker": "CHEF",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-06-17",
      "entry_price": 93.14,
      "allocated_usd": 500,
      "shares": 5.3683,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 79.17,
      "stop_loss": 95.0,
      "max_hold_date": "2026-06-19",
      "daily_prices": {
        "2026-06-18": {
          "open": 93.72,
          "high": 96.38,
          "low": 91.68,
          "close": 95.4,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-06-18",
      "close_price": 95.0,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.28,
      "position_usd": 214.21
    },
    {
      "ticker": "SBFG",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-06-17",
      "entry_price": 22.33,
      "allocated_usd": 500,
      "shares": 22.3914,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 25.68,
      "stop_loss": 21.88,
      "max_hold_date": "2026-06-19",
      "daily_prices": {
        "2026-06-18": {
          "open": 22.46,
          "high": 22.79,
          "low": 21.83,
          "close": 22.75,
          "pnl_pct": -2.02
        }
      },
      "close_date": "2026-06-18",
      "close_price": 21.88,
      "final_pnl_pct": -2.02,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.33,
      "position_usd": 214.21
    },
    {
      "ticker": "HOFT",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-06-18",
      "entry_price": 15.61,
      "allocated_usd": 500,
      "shares": 32.0307,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 17.95,
      "stop_loss": 15.3,
      "max_hold_date": "2026-06-22",
      "daily_prices": {
        "2026-06-22": {
          "open": 16.23,
          "high": 17.34,
          "low": 15.97,
          "close": 16.71,
          "pnl_pct": 7.05
        }
      },
      "close_date": "2026-06-22",
      "close_price": 16.71,
      "final_pnl_pct": 7.05,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 15.04,
      "position_usd": 213.35
    },
    {
      "ticker": "SWBI",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-06-18",
      "entry_price": 16.15,
      "allocated_usd": 500,
      "shares": 30.9598,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 13.73,
      "stop_loss": 16.47,
      "max_hold_date": "2026-06-22",
      "daily_prices": {
        "2026-06-22": {
          "open": 15.67,
          "high": 16.14,
          "low": 14.14,
          "close": 16.02,
          "pnl_pct": 0.8
        }
      },
      "close_date": "2026-06-22",
      "close_price": 16.02,
      "final_pnl_pct": 0.8,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 1.71,
      "position_usd": 213.35
    },
    {
      "ticker": "WSBC",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-06-18",
      "entry_price": 35.92,
      "allocated_usd": 500,
      "shares": 13.9198,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 41.31,
      "stop_loss": 35.2,
      "max_hold_date": "2026-06-22",
      "daily_prices": {
        "2026-06-22": {
          "open": 35.38,
          "high": 36.11,
          "low": 35.38,
          "close": 35.96,
          "pnl_pct": 0.11
        }
      },
      "close_date": "2026-06-22",
      "close_price": 35.96,
      "final_pnl_pct": 0.11,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 0.23,
      "position_usd": 213.35
    },
    {
      "ticker": "SWBI",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-06-22",
      "entry_price": 16.08,
      "allocated_usd": 500,
      "shares": 31.0945,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 13.67,
      "stop_loss": 16.4,
      "max_hold_date": "2026-06-24",
      "daily_prices": {
        "2026-06-23": {
          "open": 15.75,
          "high": 17.04,
          "low": 15.6,
          "close": 16.23,
          "pnl_pct": -1.99
        }
      },
      "close_date": "2026-06-23",
      "close_price": 16.4,
      "final_pnl_pct": -1.99,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.28,
      "position_usd": 215.04
    },
    {
      "ticker": "HOFT",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-06-22",
      "entry_price": 15.8,
      "allocated_usd": 500,
      "shares": 31.6456,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 18.17,
      "stop_loss": 15.48,
      "max_hold_date": "2026-06-24",
      "daily_prices": {
        "2026-06-23": {
          "open": 16.7,
          "high": 17.3,
          "low": 16.36,
          "close": 16.95,
          "pnl_pct": 7.28
        },
        "2026-06-24": {
          "open": 17.06,
          "high": 17.3,
          "low": 16.53,
          "close": 16.75,
          "pnl_pct": 6.01
        }
      },
      "close_date": "2026-06-24",
      "close_price": 16.75,
      "final_pnl_pct": 6.01,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 12.92,
      "position_usd": 215.04
    },
    {
      "ticker": "HBNC",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-06-22",
      "entry_price": 19.34,
      "allocated_usd": 500,
      "shares": 25.8532,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 16.44,
      "stop_loss": 19.73,
      "max_hold_date": "2026-06-24",
      "daily_prices": {
        "2026-06-23": {
          "open": 19.1,
          "high": 19.39,
          "low": 18.99,
          "close": 19.36,
          "pnl_pct": -0.1
        },
        "2026-06-24": {
          "open": 19.38,
          "high": 19.48,
          "low": 19.28,
          "close": 19.48,
          "pnl_pct": -0.72
        }
      },
      "close_date": "2026-06-24",
      "close_price": 19.48,
      "final_pnl_pct": -0.72,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -1.55,
      "position_usd": 215.04
    },
    {
      "ticker": "SNEX",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-06-23",
      "entry_price": 138.79,
      "allocated_usd": 500,
      "shares": 3.6026,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 117.97,
      "stop_loss": 141.57,
      "max_hold_date": "2026-06-25",
      "daily_prices": {
        "2026-06-24": {
          "open": 92.0,
          "high": 93.26,
          "low": 89.16,
          "close": 90.75,
          "pnl_pct": 15.0
        }
      },
      "close_date": "2026-06-24",
      "close_price": 117.97,
      "final_pnl_pct": 15.0,
      "close_reason": "take_profit",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 32.19,
      "position_usd": 214.62
    },
    {
      "ticker": "FISI",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-06-23",
      "entry_price": 37.89,
      "allocated_usd": 500,
      "shares": 13.1961,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 43.57,
      "stop_loss": 37.13,
      "max_hold_date": "2026-06-25",
      "daily_prices": {
        "2026-06-24": {
          "open": 37.75,
          "high": 38.2,
          "low": 37.61,
          "close": 38.02,
          "pnl_pct": 0.34
        },
        "2026-06-25": {
          "open": 38.02,
          "high": 38.53,
          "low": 37.75,
          "close": 38.05,
          "pnl_pct": 0.42
        }
      },
      "close_date": "2026-06-25",
      "close_price": 38.05,
      "final_pnl_pct": 0.42,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 0.9,
      "position_usd": 214.62
    },
    {
      "ticker": "WSBC",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-06-23",
      "entry_price": 36.7,
      "allocated_usd": 500,
      "shares": 13.624,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 42.2,
      "stop_loss": 35.97,
      "max_hold_date": "2026-06-25",
      "daily_prices": {
        "2026-06-24": {
          "open": 36.53,
          "high": 37.33,
          "low": 36.18,
          "close": 37.1,
          "pnl_pct": 1.09
        },
        "2026-06-25": {
          "open": 37.32,
          "high": 37.87,
          "low": 37.24,
          "close": 37.78,
          "pnl_pct": 2.94
        }
      },
      "close_date": "2026-06-25",
      "close_price": 37.78,
      "final_pnl_pct": 2.94,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 6.31,
      "position_usd": 214.62
    },
    {
      "ticker": "OBT",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-06-24",
      "entry_price": 36.5,
      "allocated_usd": 500,
      "shares": 13.6986,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 41.97,
      "stop_loss": 35.77,
      "max_hold_date": "2026-06-26",
      "daily_prices": {
        "2026-06-25": {
          "open": 36.16,
          "high": 36.79,
          "low": 36.16,
          "close": 36.49,
          "pnl_pct": -0.03
        },
        "2026-06-26": {
          "open": 36.62,
          "high": 37.31,
          "low": 36.11,
          "close": 36.55,
          "pnl_pct": 0.14
        }
      },
      "close_date": "2026-06-26",
      "close_price": 36.55,
      "final_pnl_pct": 0.14,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 0.31,
      "position_usd": 218.97
    },
    {
      "ticker": "FISI",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-06-24",
      "entry_price": 38.4,
      "allocated_usd": 500,
      "shares": 13.0208,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 44.16,
      "stop_loss": 37.63,
      "max_hold_date": "2026-06-26",
      "daily_prices": {
        "2026-06-25": {
          "open": 38.02,
          "high": 38.53,
          "low": 37.75,
          "close": 38.05,
          "pnl_pct": -0.91
        },
        "2026-06-26": {
          "open": 38.05,
          "high": 38.61,
          "low": 37.4,
          "close": 38.27,
          "pnl_pct": -2.01
        }
      },
      "close_date": "2026-06-26",
      "close_price": 37.63,
      "final_pnl_pct": -2.01,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.4,
      "position_usd": 218.97
    },
    {
      "ticker": "SWBI",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-06-24",
      "entry_price": 16.67,
      "allocated_usd": 500,
      "shares": 29.994,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 14.17,
      "stop_loss": 17.0,
      "max_hold_date": "2026-06-26",
      "daily_prices": {
        "2026-06-25": {
          "open": 15.77,
          "high": 15.96,
          "low": 15.2,
          "close": 15.28,
          "pnl_pct": 8.34
        },
        "2026-06-26": {
          "open": 15.14,
          "high": 15.29,
          "low": 14.45,
          "close": 14.83,
          "pnl_pct": 11.04
        }
      },
      "close_date": "2026-06-26",
      "close_price": 14.83,
      "final_pnl_pct": 11.04,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 24.17,
      "position_usd": 218.97
    },
    {
      "ticker": "WSBC",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-06-25",
      "entry_price": 37.86,
      "allocated_usd": 500,
      "shares": 13.2066,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 43.54,
      "stop_loss": 37.1,
      "max_hold_date": "2026-06-29",
      "daily_prices": {
        "2026-06-26": {
          "open": 37.84,
          "high": 38.46,
          "low": 37.73,
          "close": 38.02,
          "pnl_pct": 0.42
        },
        "2026-06-29": {
          "open": 37.8,
          "high": 38.03,
          "low": 37.45,
          "close": 38.01,
          "pnl_pct": 0.4
        }
      },
      "close_date": "2026-06-29",
      "close_price": 38.01,
      "final_pnl_pct": 0.4,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 0.88,
      "position_usd": 219.69
    },
    {
      "ticker": "OBT",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-06-25",
      "entry_price": 36.74,
      "allocated_usd": 500,
      "shares": 13.6091,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 42.25,
      "stop_loss": 36.01,
      "max_hold_date": "2026-06-29",
      "daily_prices": {
        "2026-06-26": {
          "open": 36.62,
          "high": 37.31,
          "low": 36.11,
          "close": 36.55,
          "pnl_pct": -0.52
        },
        "2026-06-29": {
          "open": 36.57,
          "high": 37.3,
          "low": 36.28,
          "close": 36.84,
          "pnl_pct": 0.27
        }
      },
      "close_date": "2026-06-29",
      "close_price": 36.84,
      "final_pnl_pct": 0.27,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 0.59,
      "position_usd": 219.69
    },
    {
      "ticker": "HOFT",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-06-25",
      "entry_price": 17.05,
      "allocated_usd": 500,
      "shares": 29.3255,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 14.49,
      "stop_loss": 17.39,
      "max_hold_date": "2026-06-29",
      "daily_prices": {
        "2026-06-26": {
          "open": 16.68,
          "high": 17.11,
          "low": 16.51,
          "close": 16.8,
          "pnl_pct": 1.47
        },
        "2026-06-29": {
          "open": 15.53,
          "high": 17.06,
          "low": 14.82,
          "close": 16.73,
          "pnl_pct": 1.88
        }
      },
      "close_date": "2026-06-29",
      "close_price": 16.73,
      "final_pnl_pct": 1.88,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 4.13,
      "position_usd": 219.69
    },
    {
      "ticker": "TSBK",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-06-26",
      "entry_price": 44.88,
      "allocated_usd": 500,
      "shares": 11.1408,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 38.15,
      "stop_loss": 45.78,
      "max_hold_date": "2026-06-30",
      "daily_prices": {
        "2026-06-29": {
          "open": 44.21,
          "high": 44.22,
          "low": 43.48,
          "close": 44.05,
          "pnl_pct": 1.85
        },
        "2026-06-30": {
          "open": 43.89,
          "high": 44.23,
          "low": 43.43,
          "close": 44.23,
          "pnl_pct": 1.45
        }
      },
      "close_date": "2026-06-30",
      "close_price": 44.23,
      "final_pnl_pct": 1.45,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 3.21,
      "position_usd": 221.7
    },
    {
      "ticker": "SBFG",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-06-26",
      "entry_price": 23.2,
      "allocated_usd": 500,
      "shares": 21.5517,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 26.68,
      "stop_loss": 22.74,
      "max_hold_date": "2026-06-30",
      "daily_prices": {
        "2026-06-29": {
          "open": 24.43,
          "high": 24.62,
          "low": 23.35,
          "close": 24.18,
          "pnl_pct": 4.22
        },
        "2026-06-30": {
          "open": 24.22,
          "high": 25.38,
          "low": 23.84,
          "close": 24.98,
          "pnl_pct": 7.67
        }
      },
      "close_date": "2026-06-30",
      "close_price": 24.98,
      "final_pnl_pct": 7.67,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 17.0,
      "position_usd": 221.7
    },
    {
      "ticker": "PTGX",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-06-29",
      "entry_price": 121.88,
      "allocated_usd": 500,
      "shares": 4.1024,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 103.6,
      "stop_loss": 124.32,
      "max_hold_date": "2026-07-01",
      "daily_prices": {
        "2026-06-30": {
          "open": 122.04,
          "high": 124.71,
          "low": 119.57,
          "close": 122.58,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-06-30",
      "close_price": 124.32,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.45,
      "position_usd": 222.26
    },
    {
      "ticker": "SBFG",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-06-30",
      "entry_price": 24.46,
      "allocated_usd": 500,
      "shares": 20.4415,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 28.13,
      "stop_loss": 23.97,
      "max_hold_date": "2026-07-02",
      "daily_prices": {
        "2026-07-01": {
          "open": 25.15,
          "high": 25.43,
          "low": 23.62,
          "close": 25.3,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-07-01",
      "close_price": 23.97,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.48,
      "position_usd": 223.84
    },
    {
      "ticker": "SRRK",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-06-30",
      "entry_price": 54.96,
      "allocated_usd": 500,
      "shares": 9.0975,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 46.72,
      "stop_loss": 56.06,
      "max_hold_date": "2026-07-02",
      "daily_prices": {
        "2026-07-01": {
          "open": 54.79,
          "high": 55.02,
          "low": 52.84,
          "close": 52.84,
          "pnl_pct": 3.86
        },
        "2026-07-02": {
          "open": 52.8,
          "high": 54.94,
          "low": 51.32,
          "close": 54.88,
          "pnl_pct": 0.15
        }
      },
      "close_date": "2026-07-02",
      "close_price": 54.88,
      "final_pnl_pct": 0.15,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 0.34,
      "position_usd": 223.84
    },
    {
      "ticker": "SKWD",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-06-30",
      "entry_price": 60.19,
      "allocated_usd": 500,
      "shares": 8.307,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 51.16,
      "stop_loss": 61.39,
      "max_hold_date": "2026-07-02",
      "daily_prices": {
        "2026-07-01": {
          "open": 58.35,
          "high": 59.81,
          "low": 57.88,
          "close": 59.51,
          "pnl_pct": 1.13
        },
        "2026-07-02": {
          "open": 59.4,
          "high": 62.2,
          "low": 58.6,
          "close": 61.42,
          "pnl_pct": -1.99
        }
      },
      "close_date": "2026-07-02",
      "close_price": 61.39,
      "final_pnl_pct": -1.99,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.45,
      "position_usd": 223.84
    },
    {
      "ticker": "LGND",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-06-30",
      "entry_price": 314.04,
      "allocated_usd": 500,
      "shares": 1.5922,
      "actual_position_usd": 500.01,
      "entry_commission": 1.0,
      "take_profit": 266.93,
      "stop_loss": 320.32,
      "max_hold_date": "2026-07-02",
      "daily_prices": {
        "2026-07-01": {
          "open": 315.2,
          "high": 318.41,
          "low": 305.31,
          "close": 312.01,
          "pnl_pct": 0.65
        },
        "2026-07-02": {
          "open": 314.81,
          "high": 320.0,
          "low": 308.76,
          "close": 319.55,
          "pnl_pct": -1.75
        }
      },
      "close_date": "2026-07-02",
      "close_price": 319.55,
      "final_pnl_pct": -1.75,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -3.92,
      "position_usd": 223.84
    },
    {
      "ticker": "SBFG",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-07-01",
      "entry_price": 25.27,
      "allocated_usd": 500,
      "shares": 19.7863,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 29.06,
      "stop_loss": 24.76,
      "max_hold_date": "2026-07-03",
      "daily_prices": {
        "2026-07-02": {
          "open": 25.36,
          "high": 25.7,
          "low": 24.49,
          "close": 24.79,
          "pnl_pct": -2.02
        }
      },
      "close_date": "2026-07-02",
      "close_price": 24.76,
      "final_pnl_pct": -2.02,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.51,
      "position_usd": 223.39
    },
    {
      "ticker": "LGND",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-07-02",
      "entry_price": 312.01,
      "allocated_usd": 500,
      "shares": 1.6025,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 265.21,
      "stop_loss": 318.25,
      "max_hold_date": "2026-07-06",
      "daily_prices": {
        "2026-07-06": {
          "open": 319.94,
          "high": 322.31,
          "low": 315.76,
          "close": 320.42,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-07-06",
      "close_price": 318.25,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.44,
      "position_usd": 222.14
    },
    {
      "ticker": "SKWD",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-07-02",
      "entry_price": 59.51,
      "allocated_usd": 500,
      "shares": 8.4019,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 68.44,
      "stop_loss": 58.32,
      "max_hold_date": "2026-07-06",
      "daily_prices": {
        "2026-07-06": {
          "open": 61.0,
          "high": 61.37,
          "low": 59.29,
          "close": 60.2,
          "pnl_pct": 1.16
        }
      },
      "close_date": "2026-07-06",
      "close_price": 60.2,
      "final_pnl_pct": 1.16,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 2.58,
      "position_usd": 222.14
    },
    {
      "ticker": "MVBF",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-07-02",
      "entry_price": 29.84,
      "allocated_usd": 500,
      "shares": 16.756,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 25.36,
      "stop_loss": 30.44,
      "max_hold_date": "2026-07-06",
      "daily_prices": {
        "2026-07-06": {
          "open": 28.9,
          "high": 29.39,
          "low": 28.33,
          "close": 28.54,
          "pnl_pct": 4.36
        }
      },
      "close_date": "2026-07-06",
      "close_price": 28.54,
      "final_pnl_pct": 4.36,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 9.69,
      "position_usd": 222.14
    },
    {
      "ticker": "SBFG",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-07-02",
      "entry_price": 25.59,
      "allocated_usd": 500,
      "shares": 19.5389,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 21.75,
      "stop_loss": 26.1,
      "max_hold_date": "2026-07-06",
      "daily_prices": {
        "2026-07-06": {
          "open": 24.79,
          "high": 25.69,
          "low": 24.62,
          "close": 25.69,
          "pnl_pct": -0.39
        }
      },
      "close_date": "2026-07-06",
      "close_price": 25.69,
      "final_pnl_pct": -0.39,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -0.87,
      "position_usd": 222.14
    },
    {
      "ticker": "UTMD",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-07-06",
      "entry_price": 72.78,
      "allocated_usd": 500,
      "shares": 6.87,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 61.86,
      "stop_loss": 74.24,
      "max_hold_date": "2026-07-08",
      "daily_prices": {
        "2026-07-07": {
          "open": 70.91,
          "high": 70.91,
          "low": 68.54,
          "close": 68.73,
          "pnl_pct": 5.56
        },
        "2026-07-08": {
          "open": 67.62,
          "high": 68.89,
          "low": 66.67,
          "close": 67.47,
          "pnl_pct": 7.3
        }
      },
      "close_date": "2026-07-08",
      "close_price": 67.47,
      "final_pnl_pct": 7.3,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 16.27,
      "position_usd": 222.83
    },
    {
      "ticker": "OBT",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-07-06",
      "entry_price": 37.65,
      "allocated_usd": 500,
      "shares": 13.2802,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 32.0,
      "stop_loss": 38.4,
      "max_hold_date": "2026-07-08",
      "daily_prices": {
        "2026-07-07": {
          "open": 37.28,
          "high": 37.58,
          "low": 35.93,
          "close": 36.1,
          "pnl_pct": 4.12
        },
        "2026-07-08": {
          "open": 35.98,
          "high": 36.29,
          "low": 35.22,
          "close": 35.81,
          "pnl_pct": 4.89
        }
      },
      "close_date": "2026-07-08",
      "close_price": 35.81,
      "final_pnl_pct": 4.89,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 10.9,
      "position_usd": 222.83
    },
    {
      "ticker": "MVBF",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-07-06",
      "entry_price": 29.41,
      "allocated_usd": 500,
      "shares": 17.001,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 25.0,
      "stop_loss": 30.0,
      "max_hold_date": "2026-07-08",
      "daily_prices": {
        "2026-07-07": {
          "open": 28.77,
          "high": 28.93,
          "low": 28.21,
          "close": 28.25,
          "pnl_pct": 3.94
        },
        "2026-07-08": {
          "open": 28.12,
          "high": 28.12,
          "low": 27.25,
          "close": 27.65,
          "pnl_pct": 5.98
        }
      },
      "close_date": "2026-07-08",
      "close_price": 27.65,
      "final_pnl_pct": 5.98,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 13.33,
      "position_usd": 222.83
    },
    {
      "ticker": "AOUT",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-07-07",
      "entry_price": 14.28,
      "allocated_usd": 500,
      "shares": 35.014,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 12.14,
      "stop_loss": 14.57,
      "max_hold_date": "2026-07-09",
      "daily_prices": {
        "2026-07-08": {
          "open": 13.91,
          "high": 14.25,
          "low": 13.65,
          "close": 13.93,
          "pnl_pct": 2.45
        },
        "2026-07-09": {
          "open": 13.83,
          "high": 14.28,
          "low": 13.5,
          "close": 14.27,
          "pnl_pct": 0.07
        }
      },
      "close_date": "2026-07-09",
      "close_price": 14.27,
      "final_pnl_pct": 0.07,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 0.16,
      "position_usd": 222.83
    },
    {
      "ticker": "ITIC",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-07-08",
      "entry_price": 276.75,
      "allocated_usd": 500,
      "shares": 1.8067,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 235.24,
      "stop_loss": 282.29,
      "max_hold_date": "2026-07-10",
      "daily_prices": {
        "2026-07-09": {
          "open": 253.15,
          "high": 253.53,
          "low": 250.33,
          "close": 251.62,
          "pnl_pct": 9.08
        },
        "2026-07-10": {
          "open": 252.48,
          "high": 256.69,
          "low": 250.74,
          "close": 254.98,
          "pnl_pct": 7.87
        }
      },
      "close_date": "2026-07-10",
      "close_price": 254.98,
      "final_pnl_pct": 7.87,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 17.86,
      "position_usd": 226.88
    },
    {
      "ticker": "TRVI",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-07-08",
      "entry_price": 19.5,
      "allocated_usd": 500,
      "shares": 25.641,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 16.57,
      "stop_loss": 19.89,
      "max_hold_date": "2026-07-10",
      "daily_prices": {
        "2026-07-09": {
          "open": 18.62,
          "high": 18.93,
          "low": 18.32,
          "close": 18.4,
          "pnl_pct": 5.64
        },
        "2026-07-10": {
          "open": 18.32,
          "high": 18.33,
          "low": 17.52,
          "close": 17.84,
          "pnl_pct": 8.51
        }
      },
      "close_date": "2026-07-10",
      "close_price": 17.84,
      "final_pnl_pct": 8.51,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 19.31,
      "position_usd": 226.88
    },
    {
      "ticker": "LGND",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-07-08",
      "entry_price": 319.43,
      "allocated_usd": 500,
      "shares": 1.5653,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 271.52,
      "stop_loss": 325.82,
      "max_hold_date": "2026-07-10",
      "daily_prices": {
        "2026-07-09": {
          "open": 320.08,
          "high": 323.33,
          "low": 315.02,
          "close": 322.61,
          "pnl_pct": -1.0
        },
        "2026-07-10": {
          "open": 322.23,
          "high": 322.81,
          "low": 310.67,
          "close": 316.24,
          "pnl_pct": 1.0
        }
      },
      "close_date": "2026-07-10",
      "close_price": 316.24,
      "final_pnl_pct": 1.0,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 2.27,
      "position_usd": 226.88
    },
    {
      "ticker": "ITIC",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-07-09",
      "entry_price": 273.45,
      "allocated_usd": 500,
      "shares": 1.8285,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 232.43,
      "stop_loss": 278.92,
      "max_hold_date": "2026-07-13",
      "daily_prices": {
        "2026-07-10": {
          "open": 252.48,
          "high": 256.69,
          "low": 250.74,
          "close": 254.98,
          "pnl_pct": 6.75
        },
        "2026-07-13": {
          "open": 254.98,
          "high": 259.47,
          "low": 248.93,
          "close": 257.93,
          "pnl_pct": 5.68
        }
      },
      "close_date": "2026-07-13",
      "close_price": 257.93,
      "final_pnl_pct": 5.68,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 12.89,
      "position_usd": 226.9
    },
    {
      "ticker": "PTGX",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-07-10",
      "entry_price": 131.81,
      "allocated_usd": 500,
      "shares": 3.7933,
      "actual_position_usd": 499.99,
      "entry_commission": 1.0,
      "take_profit": 112.04,
      "stop_loss": 134.45,
      "max_hold_date": "2026-07-14",
      "daily_prices": {
        "2026-07-13": {
          "open": 130.05,
          "high": 131.36,
          "low": 125.32,
          "close": 129.89,
          "pnl_pct": 1.46
        },
        "2026-07-14": {
          "open": 131.89,
          "high": 131.95,
          "low": 128.68,
          "close": 131.27,
          "pnl_pct": 0.41
        }
      },
      "close_date": "2026-07-14",
      "close_price": 131.27,
      "final_pnl_pct": 0.41,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 0.95,
      "position_usd": 230.84
    },
    {
      "ticker": "ITIC",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-07-10",
      "entry_price": 271.41,
      "allocated_usd": 500,
      "shares": 1.8422,
      "actual_position_usd": 499.99,
      "entry_commission": 1.0,
      "take_profit": 230.7,
      "stop_loss": 276.84,
      "max_hold_date": "2026-07-14",
      "daily_prices": {
        "2026-07-13": {
          "open": 254.98,
          "high": 259.47,
          "low": 248.93,
          "close": 257.93,
          "pnl_pct": 4.97
        },
        "2026-07-14": {
          "open": 257.02,
          "high": 259.72,
          "low": 256.3,
          "close": 257.49,
          "pnl_pct": 5.13
        }
      },
      "close_date": "2026-07-14",
      "close_price": 257.49,
      "final_pnl_pct": 5.13,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 11.84,
      "position_usd": 230.84
    },
    {
      "ticker": "YORW",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-07-10",
      "entry_price": 30.8,
      "allocated_usd": 500,
      "shares": 16.2338,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 26.18,
      "stop_loss": 31.42,
      "max_hold_date": "2026-07-14",
      "daily_prices": {
        "2026-07-13": {
          "open": 30.55,
          "high": 30.8,
          "low": 30.38,
          "close": 30.74,
          "pnl_pct": 0.19
        },
        "2026-07-14": {
          "open": 30.74,
          "high": 31.11,
          "low": 30.68,
          "close": 30.77,
          "pnl_pct": 0.1
        }
      },
      "close_date": "2026-07-14",
      "close_price": 30.77,
      "final_pnl_pct": 0.1,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 0.23,
      "position_usd": 230.84
    },
    {
      "ticker": "ITIC",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-07-13",
      "entry_price": 276.0,
      "allocated_usd": 500,
      "shares": 1.8116,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 234.6,
      "stop_loss": 281.52,
      "max_hold_date": "2026-07-15",
      "daily_prices": {
        "2026-07-14": {
          "open": 257.02,
          "high": 259.72,
          "low": 256.3,
          "close": 257.49,
          "pnl_pct": 6.71
        },
        "2026-07-15": {
          "open": 252.71,
          "high": 258.03,
          "low": 250.85,
          "close": 252.76,
          "pnl_pct": 8.42
        }
      },
      "close_date": "2026-07-15",
      "close_price": 252.76,
      "final_pnl_pct": 8.42,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 19.55,
      "position_usd": 232.13
    },
    {
      "ticker": "STRS",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-07-14",
      "entry_price": 20.93,
      "allocated_usd": 500,
      "shares": 23.8892,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 17.79,
      "stop_loss": 21.35,
      "max_hold_date": "2026-07-16",
      "daily_prices": {
        "2026-07-15": {
          "open": 20.66,
          "high": 21.29,
          "low": 20.15,
          "close": 20.7,
          "pnl_pct": 1.1
        },
        "2026-07-16": {
          "open": 20.79,
          "high": 21.0,
          "low": 20.21,
          "close": 20.67,
          "pnl_pct": 1.24
        }
      },
      "close_date": "2026-07-16",
      "close_price": 20.67,
      "final_pnl_pct": 1.24,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 2.89,
      "position_usd": 233.43
    },
    {
      "ticker": "TCBK",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-07-14",
      "entry_price": 60.07,
      "allocated_usd": 500,
      "shares": 8.3236,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 51.06,
      "stop_loss": 61.27,
      "max_hold_date": "2026-07-16",
      "daily_prices": {
        "2026-07-15": {
          "open": 58.62,
          "high": 59.11,
          "low": 57.79,
          "close": 58.62,
          "pnl_pct": 2.41
        },
        "2026-07-16": {
          "open": 58.71,
          "high": 60.87,
          "low": 58.5,
          "close": 60.78,
          "pnl_pct": -1.18
        }
      },
      "close_date": "2026-07-16",
      "close_price": 60.78,
      "final_pnl_pct": -1.18,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -2.75,
      "position_usd": 233.43
    },
    {
      "ticker": "WDFC",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-07-14",
      "entry_price": 251.43,
      "allocated_usd": 500,
      "shares": 1.9886,
      "actual_position_usd": 499.99,
      "entry_commission": 1.0,
      "take_profit": 213.72,
      "stop_loss": 256.46,
      "max_hold_date": "2026-07-16",
      "daily_prices": {
        "2026-07-15": {
          "open": 246.49,
          "high": 249.22,
          "low": 244.29,
          "close": 247.14,
          "pnl_pct": 1.71
        },
        "2026-07-16": {
          "open": 246.24,
          "high": 256.16,
          "low": 246.24,
          "close": 254.04,
          "pnl_pct": -1.04
        }
      },
      "close_date": "2026-07-16",
      "close_price": 254.04,
      "final_pnl_pct": -1.04,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -2.43,
      "position_usd": 233.43
    },
    {
      "ticker": "TRVI",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-07-15",
      "entry_price": 17.91,
      "allocated_usd": 500,
      "shares": 27.9174,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 15.22,
      "stop_loss": 18.27,
      "max_hold_date": "2026-07-17",
      "daily_prices": {
        "2026-07-16": {
          "open": 17.97,
          "high": 18.13,
          "low": 17.02,
          "close": 17.36,
          "pnl_pct": 3.07
        },
        "2026-07-17": {
          "open": 17.58,
          "high": 20.22,
          "low": 17.23,
          "close": 19.07,
          "pnl_pct": -2.01
        }
      },
      "close_date": "2026-07-17",
      "close_price": 18.27,
      "final_pnl_pct": -2.01,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.73,
      "position_usd": 235.39
    },
    {
      "ticker": "STRS",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-07-16",
      "entry_price": 20.7,
      "allocated_usd": 500,
      "shares": 24.1546,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 23.8,
      "stop_loss": 20.29,
      "max_hold_date": "2026-07-20",
      "daily_prices": {
        "2026-07-17": {
          "open": 20.82,
          "high": 21.05,
          "low": 20.23,
          "close": 20.72,
          "pnl_pct": -1.98
        }
      },
      "close_date": "2026-07-17",
      "close_price": 20.29,
      "final_pnl_pct": -1.98,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.66,
      "position_usd": 235.16
    },
    {
      "ticker": "PBHC",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-07-16",
      "entry_price": 16.24,
      "allocated_usd": 500,
      "shares": 30.7882,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 13.8,
      "stop_loss": 16.56,
      "max_hold_date": "2026-07-20",
      "daily_prices": {
        "2026-07-17": {
          "open": 15.67,
          "high": 16.61,
          "low": 15.67,
          "close": 16.29,
          "pnl_pct": -1.97
        }
      },
      "close_date": "2026-07-17",
      "close_price": 16.56,
      "final_pnl_pct": -1.97,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.63,
      "position_usd": 235.16
    },
    {
      "ticker": "SFBC",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-07-16",
      "entry_price": 46.72,
      "allocated_usd": 500,
      "shares": 10.7021,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 53.73,
      "stop_loss": 45.79,
      "max_hold_date": "2026-07-20",
      "daily_prices": {
        "2026-07-17": {
          "open": 46.87,
          "high": 47.63,
          "low": 45.75,
          "close": 46.45,
          "pnl_pct": -1.99
        }
      },
      "close_date": "2026-07-17",
      "close_price": 45.79,
      "final_pnl_pct": -1.99,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.68,
      "position_usd": 235.16
    },
    {
      "ticker": "TCBK",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-07-17",
      "entry_price": 61.2,
      "allocated_usd": 500,
      "shares": 8.1699,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 52.02,
      "stop_loss": 62.42,
      "max_hold_date": "2026-07-21",
      "daily_prices": {
        "2026-07-20": {
          "open": 59.78,
          "high": 59.78,
          "low": 58.8,
          "close": 58.99,
          "pnl_pct": 3.61
        },
        "2026-07-21": {
          "open": 58.78,
          "high": 59.25,
          "low": 58.57,
          "close": 59.22,
          "pnl_pct": 3.24
        }
      },
      "close_date": "2026-07-21",
      "close_price": 59.22,
      "final_pnl_pct": 3.24,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 7.56,
      "position_usd": 233.29
    },
    {
      "ticker": "CDNA",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-07-17",
      "entry_price": 38.67,
      "allocated_usd": 500,
      "shares": 12.9299,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 44.47,
      "stop_loss": 37.9,
      "max_hold_date": "2026-07-21",
      "daily_prices": {
        "2026-07-20": {
          "open": 39.3,
          "high": 39.84,
          "low": 38.03,
          "close": 38.37,
          "pnl_pct": -0.78
        },
        "2026-07-21": {
          "open": 37.7,
          "high": 39.22,
          "low": 37.25,
          "close": 38.54,
          "pnl_pct": -1.99
        }
      },
      "close_date": "2026-07-21",
      "close_price": 37.9,
      "final_pnl_pct": -1.99,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.64,
      "position_usd": 233.29
    },
    {
      "ticker": "UTMD",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-07-20",
      "entry_price": 69.8,
      "allocated_usd": 500,
      "shares": 7.1633,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 59.33,
      "stop_loss": 71.2,
      "max_hold_date": "2026-07-22",
      "daily_prices": {
        "2026-07-21": {
          "open": 67.92,
          "high": 68.91,
          "low": 66.75,
          "close": 68.55,
          "pnl_pct": 1.79
        },
        "2026-07-22": {
          "open": 68.2,
          "high": 70.25,
          "low": 67.65,
          "close": 68.59,
          "pnl_pct": 1.73
        }
      },
      "close_date": "2026-07-22",
      "close_price": 68.59,
      "final_pnl_pct": 1.73,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 4.04,
      "position_usd": 233.29
    },
    {
      "ticker": "ACIW",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-07-21",
      "entry_price": 56.87,
      "allocated_usd": 500,
      "shares": 8.792,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 48.34,
      "stop_loss": 58.01,
      "max_hold_date": "2026-07-23",
      "daily_prices": {
        "2026-07-22": {
          "open": 56.36,
          "high": 57.2,
          "low": 54.25,
          "close": 54.71,
          "pnl_pct": 3.8
        },
        "2026-07-23": {
          "open": 54.64,
          "high": 55.28,
          "low": 53.98,
          "close": 54.53,
          "pnl_pct": 4.11
        }
      },
      "close_date": "2026-07-23",
      "close_price": 54.53,
      "final_pnl_pct": 4.11,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 9.6,
      "position_usd": 233.58
    },
    {
      "ticker": "CHEF",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-07-21",
      "entry_price": 95.58,
      "allocated_usd": 500,
      "shares": 5.2312,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 81.24,
      "stop_loss": 97.49,
      "max_hold_date": "2026-07-23",
      "daily_prices": {
        "2026-07-22": {
          "open": 95.49,
          "high": 96.17,
          "low": 92.28,
          "close": 93.93,
          "pnl_pct": 1.73
        },
        "2026-07-23": {
          "open": 92.48,
          "high": 95.41,
          "low": 91.76,
          "close": 94.48,
          "pnl_pct": 1.15
        }
      },
      "close_date": "2026-07-23",
      "close_price": 94.48,
      "final_pnl_pct": 1.15,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 2.69,
      "position_usd": 233.58
    },
    {
      "ticker": "CDNA",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-07-22",
      "entry_price": 38.54,
      "allocated_usd": 500,
      "shares": 12.9735,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 32.76,
      "stop_loss": 39.31,
      "max_hold_date": "2026-07-24",
      "daily_prices": {
        "2026-07-23": {
          "open": 38.44,
          "high": 38.72,
          "low": 37.38,
          "close": 37.61,
          "pnl_pct": 2.41
        },
        "2026-07-24": {
          "open": 37.8,
          "high": 38.48,
          "low": 37.05,
          "close": 37.14,
          "pnl_pct": 3.63
        }
      },
      "close_date": "2026-07-24",
      "close_price": 37.14,
      "final_pnl_pct": 3.63,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 8.49,
      "position_usd": 233.98
    },
    {
      "ticker": "XNCR",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-07-22",
      "entry_price": 20.45,
      "allocated_usd": 500,
      "shares": 24.4499,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 17.38,
      "stop_loss": 20.86,
      "max_hold_date": "2026-07-24",
      "daily_prices": {
        "2026-07-23": {
          "open": 19.18,
          "high": 20.02,
          "low": 18.83,
          "close": 19.53,
          "pnl_pct": 4.5
        },
        "2026-07-24": {
          "open": 19.53,
          "high": 19.9,
          "low": 18.94,
          "close": 19.44,
          "pnl_pct": 4.94
        }
      },
      "close_date": "2026-07-24",
      "close_price": 19.44,
      "final_pnl_pct": 4.94,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 11.56,
      "position_usd": 233.98
    },
    {
      "ticker": "CDNA",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-07-23",
      "entry_price": 37.78,
      "allocated_usd": 500,
      "shares": 13.2345,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 43.45,
      "stop_loss": 37.02,
      "max_hold_date": "2026-07-27",
      "daily_prices": {
        "2026-07-24": {
          "open": 37.8,
          "high": 38.48,
          "low": 37.05,
          "close": 37.14,
          "pnl_pct": -1.69
        },
        "2026-07-27": {
          "open": 37.21,
          "high": 37.74,
          "low": 36.25,
          "close": 36.36,
          "pnl_pct": -2.01
        }
      },
      "close_date": "2026-07-27",
      "close_price": 37.02,
      "final_pnl_pct": -2.01,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.73,
      "position_usd": 235.21
    },
    {
      "ticker": "LCNB",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-07-23",
      "entry_price": 19.57,
      "allocated_usd": 500,
      "shares": 25.5493,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 16.63,
      "stop_loss": 19.96,
      "max_hold_date": "2026-07-27",
      "daily_prices": {
        "2026-07-24": {
          "open": 19.16,
          "high": 19.82,
          "low": 18.74,
          "close": 19.54,
          "pnl_pct": 0.15
        },
        "2026-07-27": {
          "open": 19.47,
          "high": 19.99,
          "low": 19.47,
          "close": 19.89,
          "pnl_pct": -1.99
        }
      },
      "close_date": "2026-07-27",
      "close_price": 19.96,
      "final_pnl_pct": -1.99,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.68,
      "position_usd": 235.21
    },
    {
      "ticker": "HBCP",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-07-24",
      "entry_price": 69.86,
      "allocated_usd": 500,
      "shares": 7.1572,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 59.38,
      "stop_loss": 71.26,
      "max_hold_date": "2026-07-28",
      "daily_prices": {
        "2026-07-27": {
          "open": 69.82,
          "high": 70.68,
          "low": 69.14,
          "close": 69.6,
          "pnl_pct": 0.37
        },
        "2026-07-28": {
          "open": 69.6,
          "high": 71.33,
          "low": 69.6,
          "close": 70.9,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-07-28",
      "close_price": 71.26,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.74,
      "position_usd": 237.22
    },
    {
      "ticker": "HFWA",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-07-24",
      "entry_price": 30.22,
      "allocated_usd": 500,
      "shares": 16.5453,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 25.69,
      "stop_loss": 30.82,
      "max_hold_date": "2026-07-28",
      "daily_prices": {
        "2026-07-27": {
          "open": 29.7,
          "high": 30.21,
          "low": 29.28,
          "close": 29.3,
          "pnl_pct": 3.04
        },
        "2026-07-28": {
          "open": 29.52,
          "high": 30.33,
          "low": 29.13,
          "close": 29.39,
          "pnl_pct": 2.75
        }
      },
      "close_date": "2026-07-28",
      "close_price": 29.39,
      "final_pnl_pct": 2.75,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 6.52,
      "position_usd": 237.22
    },
    {
      "ticker": "BANR",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-07-27",
      "entry_price": 70.29,
      "allocated_usd": 500,
      "shares": 7.1134,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 80.83,
      "stop_loss": 68.88,
      "max_hold_date": "2026-07-29",
      "daily_prices": {
        "2026-07-28": {
          "open": 69.8,
          "high": 70.02,
          "low": 68.8,
          "close": 69.52,
          "pnl_pct": -2.01
        }
      },
      "close_date": "2026-07-28",
      "close_price": 68.88,
      "final_pnl_pct": -2.01,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.75,
      "position_usd": 236.28
    },
    {
      "ticker": "LCNB",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-07-27",
      "entry_price": 20.0,
      "allocated_usd": 500,
      "shares": 25.0,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 17.0,
      "stop_loss": 20.4,
      "max_hold_date": "2026-07-29",
      "daily_prices": {
        "2026-07-28": {
          "open": 19.84,
          "high": 20.83,
          "low": 19.8,
          "close": 20.5,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-07-28",
      "close_price": 20.4,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.73,
      "position_usd": 236.28
    },
    {
      "ticker": "ECPG",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-07-28",
      "entry_price": 94.45,
      "allocated_usd": 500,
      "shares": 5.2938,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 80.28,
      "stop_loss": 96.34,
      "max_hold_date": "2026-07-30",
      "daily_prices": {
        "2026-07-29": {
          "open": 95.16,
          "high": 97.8,
          "low": 93.4,
          "close": 93.83,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-07-29",
      "close_price": 96.34,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.71,
      "position_usd": 235.51
    },
    {
      "ticker": "LCNB",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-07-28",
      "entry_price": 20.36,
      "allocated_usd": 500,
      "shares": 24.558,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 17.31,
      "stop_loss": 20.77,
      "max_hold_date": "2026-07-30",
      "daily_prices": {
        "2026-07-29": {
          "open": 20.3,
          "high": 20.76,
          "low": 19.75,
          "close": 19.84,
          "pnl_pct": 2.55
        },
        "2026-07-30": {
          "open": 19.85,
          "high": 20.06,
          "low": 19.56,
          "close": 19.6,
          "pnl_pct": 3.73
        }
      },
      "close_date": "2026-07-30",
      "close_price": 19.6,
      "final_pnl_pct": 3.73,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 8.78,
      "position_usd": 235.51
    },
    {
      "ticker": "IMMR",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-07-28",
      "entry_price": 7.74,
      "allocated_usd": 500,
      "shares": 64.5995,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 6.58,
      "stop_loss": 7.89,
      "max_hold_date": "2026-07-30",
      "daily_prices": {
        "2026-07-29": {
          "open": 7.54,
          "high": 7.63,
          "low": 7.21,
          "close": 7.25,
          "pnl_pct": 6.33
        },
        "2026-07-30": {
          "open": 7.28,
          "high": 7.49,
          "low": 7.13,
          "close": 7.33,
          "pnl_pct": 5.3
        }
      },
      "close_date": "2026-07-30",
      "close_price": 7.33,
      "final_pnl_pct": 5.3,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 12.48,
      "position_usd": 235.51
    },
    {
      "ticker": "IMMR",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-07-29",
      "entry_price": 7.62,
      "allocated_usd": 500,
      "shares": 65.6168,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 6.48,
      "stop_loss": 7.77,
      "max_hold_date": "2026-07-31",
      "daily_prices": {
        "2026-07-30": {
          "open": 7.28,
          "high": 7.49,
          "low": 7.13,
          "close": 7.33,
          "pnl_pct": 3.81
        },
        "2026-07-31": {
          "open": 7.3,
          "high": 7.52,
          "low": 7.3,
          "close": 7.48,
          "pnl_pct": 1.84
        }
      },
      "close_date": "2026-07-31",
      "close_price": 7.48,
      "final_pnl_pct": 1.84,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 4.32,
      "position_usd": 235.03
    },
    {
      "ticker": "IMMR",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-07-30",
      "entry_price": 7.33,
      "allocated_usd": 500,
      "shares": 68.2128,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 6.23,
      "stop_loss": 7.48,
      "max_hold_date": "2026-08-03",
      "daily_prices": {
        "2026-07-31": {
          "open": 7.3,
          "high": 7.52,
          "low": 7.3,
          "close": 7.48,
          "pnl_pct": -2.05
        }
      },
      "close_date": "2026-07-31",
      "close_price": 7.48,
      "final_pnl_pct": -2.05,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.86,
      "position_usd": 237.16
    },
    {
      "ticker": "UTMD",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-07-30",
      "entry_price": 70.94,
      "allocated_usd": 500,
      "shares": 7.0482,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 60.3,
      "stop_loss": 72.36,
      "max_hold_date": "2026-08-03",
      "daily_prices": {
        "2026-07-31": {
          "open": 69.41,
          "high": 70.15,
          "low": 68.81,
          "close": 69.91,
          "pnl_pct": 1.45
        },
        "2026-08-03": {
          "open": 71.38,
          "high": 74.36,
          "low": 70.41,
          "close": 72.12,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-08-03",
      "close_price": 72.36,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.74,
      "position_usd": 237.16
    },
    {
      "ticker": "ECPG",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-07-30",
      "entry_price": 93.83,
      "allocated_usd": 500,
      "shares": 5.3288,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 107.9,
      "stop_loss": 91.95,
      "max_hold_date": "2026-08-03",
      "daily_prices": {
        "2026-07-31": {
          "open": 93.76,
          "high": 95.52,
          "low": 92.81,
          "close": 94.08,
          "pnl_pct": 0.27
        },
        "2026-08-03": {
          "open": 95.12,
          "high": 98.15,
          "low": 95.05,
          "close": 96.28,
          "pnl_pct": 2.61
        }
      },
      "close_date": "2026-08-03",
      "close_price": 96.28,
      "final_pnl_pct": 2.61,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 6.19,
      "position_usd": 237.16
    },
    {
      "ticker": "SLGN",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-07-31",
      "entry_price": 39.99,
      "allocated_usd": 500,
      "shares": 12.5031,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 33.99,
      "stop_loss": 40.79,
      "max_hold_date": "2026-08-04",
      "daily_prices": {
        "2026-08-03": {
          "open": 40.22,
          "high": 41.11,
          "low": 39.95,
          "close": 40.96,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-08-03",
      "close_price": 40.79,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.74,
      "position_usd": 237.11
    },
    {
      "ticker": "GKOS",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-07-31",
      "entry_price": 167.87,
      "allocated_usd": 500,
      "shares": 2.9785,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 193.05,
      "stop_loss": 164.51,
      "max_hold_date": "2026-08-04",
      "daily_prices": {
        "2026-08-03": {
          "open": 168.66,
          "high": 173.98,
          "low": 168.6,
          "close": 170.87,
          "pnl_pct": 1.79
        },
        "2026-08-04": {
          "open": 171.75,
          "high": 172.91,
          "low": 167.64,
          "close": 170.53,
          "pnl_pct": 1.58
        }
      },
      "close_date": "2026-08-04",
      "close_price": 170.53,
      "final_pnl_pct": 1.58,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 3.75,
      "position_usd": 237.11
    },
    {
      "ticker": "GKOS",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-08-03",
      "entry_price": 166.72,
      "allocated_usd": 500,
      "shares": 2.999,
      "actual_position_usd": 499.99,
      "entry_commission": 1.0,
      "take_profit": 191.73,
      "stop_loss": 163.39,
      "max_hold_date": "2026-08-05",
      "daily_prices": {
        "2026-08-04": {
          "open": 171.75,
          "high": 172.91,
          "low": 167.64,
          "close": 170.53,
          "pnl_pct": 2.29
        },
        "2026-08-05": {
          "open": 172.01,
          "high": 172.01,
          "low": 167.81,
          "close": 170.93,
          "pnl_pct": 2.53
        }
      },
      "close_date": "2026-08-05",
      "close_price": 170.93,
      "final_pnl_pct": 2.53,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 5.99,
      "position_usd": 236.78
    },
    {
      "ticker": "IMMR",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-08-03",
      "entry_price": 7.56,
      "allocated_usd": 500,
      "shares": 66.1376,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 6.43,
      "stop_loss": 7.71,
      "max_hold_date": "2026-08-05",
      "daily_prices": {
        "2026-08-04": {
          "open": 7.5,
          "high": 7.7,
          "low": 7.48,
          "close": 7.65,
          "pnl_pct": -1.19
        },
        "2026-08-05": {
          "open": 7.66,
          "high": 7.72,
          "low": 7.55,
          "close": 7.59,
          "pnl_pct": -1.98
        }
      },
      "close_date": "2026-08-05",
      "close_price": 7.71,
      "final_pnl_pct": -1.98,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.69,
      "position_usd": 236.78
    },
    {
      "ticker": "CDNA",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-08-04",
      "entry_price": 47.03,
      "allocated_usd": 500,
      "shares": 10.6315,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 54.08,
      "stop_loss": 46.09,
      "max_hold_date": "2026-08-06",
      "daily_prices": {
        "2026-08-05": {
          "open": 47.0,
          "high": 47.08,
          "low": 45.39,
          "close": 45.5,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-08-05",
      "close_price": 46.09,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.74,
      "position_usd": 237.15
    },
    {
      "ticker": "STRA",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-08-04",
      "entry_price": 83.43,
      "allocated_usd": 500,
      "shares": 5.993,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 95.94,
      "stop_loss": 81.76,
      "max_hold_date": "2026-08-06",
      "daily_prices": {
        "2026-08-05": {
          "open": 83.04,
          "high": 83.39,
          "low": 81.67,
          "close": 82.03,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-08-05",
      "close_price": 81.76,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.74,
      "position_usd": 237.15
    },
    {
      "ticker": "CDNA",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-08-06",
      "entry_price": 45.5,
      "allocated_usd": 500,
      "shares": 10.989,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 38.67,
      "stop_loss": 46.41,
      "max_hold_date": "2026-08-10",
      "daily_prices": {
        "2026-08-07": {
          "open": 44.88,
          "high": 46.74,
          "low": 44.57,
          "close": 46.69,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-08-07",
      "close_price": 46.41,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.73,
      "position_usd": 236.33
    },
    {
      "ticker": "ESCA",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-08-06",
      "entry_price": 22.33,
      "allocated_usd": 500,
      "shares": 22.3914,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 25.68,
      "stop_loss": 21.88,
      "max_hold_date": "2026-08-10",
      "daily_prices": {
        "2026-08-07": {
          "open": 22.35,
          "high": 22.88,
          "low": 22.06,
          "close": 22.42,
          "pnl_pct": 0.4
        },
        "2026-08-10": {
          "open": 22.42,
          "high": 22.42,
          "low": 21.04,
          "close": 21.2,
          "pnl_pct": -2.02
        }
      },
      "close_date": "2026-08-10",
      "close_price": 21.88,
      "final_pnl_pct": -2.02,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.77,
      "position_usd": 236.33
    },
    {
      "ticker": "INBK",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-08-06",
      "entry_price": 29.34,
      "allocated_usd": 500,
      "shares": 17.0416,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 33.74,
      "stop_loss": 28.75,
      "max_hold_date": "2026-08-10",
      "daily_prices": {
        "2026-08-07": {
          "open": 29.23,
          "high": 29.36,
          "low": 28.84,
          "close": 29.14,
          "pnl_pct": -0.68
        },
        "2026-08-10": {
          "open": 29.17,
          "high": 29.8,
          "low": 28.86,
          "close": 29.25,
          "pnl_pct": -0.31
        }
      },
      "close_date": "2026-08-10",
      "close_price": 29.25,
      "final_pnl_pct": -0.31,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -0.73,
      "position_usd": 236.33
    },
    {
      "ticker": "MMSI",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-08-06",
      "entry_price": 87.18,
      "allocated_usd": 500,
      "shares": 5.7353,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 100.26,
      "stop_loss": 85.44,
      "max_hold_date": "2026-08-10",
      "daily_prices": {
        "2026-08-07": {
          "open": 88.09,
          "high": 89.27,
          "low": 87.47,
          "close": 89.04,
          "pnl_pct": 2.13
        },
        "2026-08-10": {
          "open": 89.04,
          "high": 90.59,
          "low": 88.99,
          "close": 89.75,
          "pnl_pct": 2.95
        }
      },
      "close_date": "2026-08-10",
      "close_price": 89.75,
      "final_pnl_pct": 2.95,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 6.97,
      "position_usd": 236.33
    },
    {
      "ticker": "MMSI",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-08-07",
      "entry_price": 87.69,
      "allocated_usd": 500,
      "shares": 5.7019,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 100.84,
      "stop_loss": 85.94,
      "max_hold_date": "2026-08-11",
      "daily_prices": {
        "2026-08-10": {
          "open": 89.04,
          "high": 90.59,
          "low": 88.99,
          "close": 89.75,
          "pnl_pct": 2.35
        },
        "2026-08-11": {
          "open": 89.94,
          "high": 92.0,
          "low": 89.76,
          "close": 91.11,
          "pnl_pct": 3.9
        }
      },
      "close_date": "2026-08-11",
      "close_price": 91.11,
      "final_pnl_pct": 3.9,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 9.2,
      "position_usd": 235.86
    },
    {
      "ticker": "NSIT",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-08-10",
      "entry_price": 149.32,
      "allocated_usd": 500,
      "shares": 3.3485,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 171.72,
      "stop_loss": 146.33,
      "max_hold_date": "2026-08-12",
      "daily_prices": {
        "2026-08-11": {
          "open": 153.39,
          "high": 155.99,
          "low": 150.76,
          "close": 150.95,
          "pnl_pct": 1.09
        },
        "2026-08-12": {
          "open": 151.17,
          "high": 155.74,
          "low": 149.69,
          "close": 154.67,
          "pnl_pct": 3.58
        }
      },
      "close_date": "2026-08-12",
      "close_price": 154.67,
      "final_pnl_pct": 3.58,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 8.45,
      "position_usd": 236.01
    },
    {
      "ticker": "BLMN",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-08-10",
      "entry_price": 10.95,
      "allocated_usd": 500,
      "shares": 45.6621,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 12.59,
      "stop_loss": 10.73,
      "max_hold_date": "2026-08-12",
      "daily_prices": {
        "2026-08-11": {
          "open": 10.87,
          "high": 11.27,
          "low": 10.82,
          "close": 11.12,
          "pnl_pct": 1.55
        },
        "2026-08-12": {
          "open": 11.24,
          "high": 11.43,
          "low": 10.94,
          "close": 11.39,
          "pnl_pct": 4.02
        }
      },
      "close_date": "2026-08-12",
      "close_price": 11.39,
      "final_pnl_pct": 4.02,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 9.49,
      "position_usd": 236.01
    },
    {
      "ticker": "PGEN",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-08-10",
      "entry_price": 7.23,
      "allocated_usd": 500,
      "shares": 69.1563,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 6.15,
      "stop_loss": 7.37,
      "max_hold_date": "2026-08-12",
      "daily_prices": {
        "2026-08-11": {
          "open": 7.1,
          "high": 7.1,
          "low": 6.75,
          "close": 6.86,
          "pnl_pct": 5.12
        },
        "2026-08-12": {
          "open": 6.88,
          "high": 6.95,
          "low": 6.65,
          "close": 6.85,
          "pnl_pct": 5.26
        }
      },
      "close_date": "2026-08-12",
      "close_price": 6.85,
      "final_pnl_pct": 5.26,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 12.41,
      "position_usd": 236.01
    },
    {
      "ticker": "BLMN",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-08-11",
      "entry_price": 11.02,
      "allocated_usd": 500,
      "shares": 45.3721,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 12.67,
      "stop_loss": 10.8,
      "max_hold_date": "2026-08-13",
      "daily_prices": {
        "2026-08-12": {
          "open": 11.24,
          "high": 11.43,
          "low": 10.94,
          "close": 11.39,
          "pnl_pct": 3.36
        },
        "2026-08-13": {
          "open": 11.41,
          "high": 11.64,
          "low": 10.76,
          "close": 10.79,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-08-13",
      "close_price": 10.8,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.74,
      "position_usd": 236.93
    },
    {
      "ticker": "ESCA",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-08-12",
      "entry_price": 20.76,
      "allocated_usd": 500,
      "shares": 24.0848,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 23.87,
      "stop_loss": 20.34,
      "max_hold_date": "2026-08-14",
      "daily_prices": {
        "2026-08-13": {
          "open": 20.87,
          "high": 21.2,
          "low": 20.4,
          "close": 20.65,
          "pnl_pct": -0.53
        },
        "2026-08-14": {
          "open": 20.73,
          "high": 20.73,
          "low": 19.84,
          "close": 19.91,
          "pnl_pct": -2.02
        }
      },
      "close_date": "2026-08-14",
      "close_price": 20.34,
      "final_pnl_pct": -2.02,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.85,
      "position_usd": 239.96
    },
    {
      "ticker": "ULBI",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-08-12",
      "entry_price": 7.16,
      "allocated_usd": 500,
      "shares": 69.8324,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 8.23,
      "stop_loss": 7.02,
      "max_hold_date": "2026-08-14",
      "daily_prices": {
        "2026-08-13": {
          "open": 7.26,
          "high": 7.49,
          "low": 7.2,
          "close": 7.44,
          "pnl_pct": 3.91
        },
        "2026-08-14": {
          "open": 7.37,
          "high": 7.65,
          "low": 7.01,
          "close": 7.51,
          "pnl_pct": -1.96
        }
      },
      "close_date": "2026-08-14",
      "close_price": 7.02,
      "final_pnl_pct": -1.96,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.7,
      "position_usd": 239.96
    },
    {
      "ticker": "ULBI",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-08-13",
      "entry_price": 7.22,
      "allocated_usd": 500,
      "shares": 69.2521,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 8.3,
      "stop_loss": 7.08,
      "max_hold_date": "2026-08-17",
      "daily_prices": {
        "2026-08-14": {
          "open": 7.37,
          "high": 7.65,
          "low": 7.01,
          "close": 7.51,
          "pnl_pct": -1.94
        }
      },
      "close_date": "2026-08-14",
      "close_price": 7.08,
      "final_pnl_pct": -1.94,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.65,
      "position_usd": 239.49
    },
    {
      "ticker": "LQDT",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-08-13",
      "entry_price": 43.11,
      "allocated_usd": 500,
      "shares": 11.5982,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 49.58,
      "stop_loss": 42.25,
      "max_hold_date": "2026-08-17",
      "daily_prices": {
        "2026-08-14": {
          "open": 43.04,
          "high": 43.53,
          "low": 42.93,
          "close": 43.47,
          "pnl_pct": 0.84
        },
        "2026-08-17": {
          "open": 43.19,
          "high": 43.65,
          "low": 42.65,
          "close": 42.71,
          "pnl_pct": -0.93
        }
      },
      "close_date": "2026-08-17",
      "close_price": 42.71,
      "final_pnl_pct": -0.93,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -2.23,
      "position_usd": 239.49
    },
    {
      "ticker": "LQDT",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-08-14",
      "entry_price": 42.94,
      "allocated_usd": 500,
      "shares": 11.6442,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 49.38,
      "stop_loss": 42.08,
      "max_hold_date": "2026-08-18",
      "daily_prices": {
        "2026-08-17": {
          "open": 43.19,
          "high": 43.65,
          "low": 42.65,
          "close": 42.71,
          "pnl_pct": -0.54
        },
        "2026-08-18": {
          "open": 42.98,
          "high": 43.32,
          "low": 42.38,
          "close": 43.26,
          "pnl_pct": 0.75
        }
      },
      "close_date": "2026-08-18",
      "close_price": 43.26,
      "final_pnl_pct": 0.75,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 1.79,
      "position_usd": 238.07
    },
    {
      "ticker": "CHEF",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-08-17",
      "entry_price": 109.08,
      "allocated_usd": 500,
      "shares": 4.5838,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 125.44,
      "stop_loss": 106.9,
      "max_hold_date": "2026-08-19",
      "daily_prices": {
        "2026-08-18": {
          "open": 110.91,
          "high": 111.8,
          "low": 108.23,
          "close": 108.3,
          "pnl_pct": -0.72
        },
        "2026-08-19": {
          "open": 106.86,
          "high": 109.91,
          "low": 105.39,
          "close": 107.36,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-08-19",
      "close_price": 106.9,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.76,
      "position_usd": 237.85
    },
    {
      "ticker": "EAT",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-08-17",
      "entry_price": 237.15,
      "allocated_usd": 500,
      "shares": 2.1084,
      "actual_position_usd": 500.01,
      "entry_commission": 1.0,
      "take_profit": 272.72,
      "stop_loss": 232.41,
      "max_hold_date": "2026-08-19",
      "daily_prices": {
        "2026-08-18": {
          "open": 239.92,
          "high": 242.95,
          "low": 234.59,
          "close": 235.65,
          "pnl_pct": -0.63
        },
        "2026-08-19": {
          "open": 236.36,
          "high": 240.35,
          "low": 230.85,
          "close": 233.46,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-08-19",
      "close_price": 232.41,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.76,
      "position_usd": 237.85
    },
    {
      "ticker": "RRGB",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-08-19",
      "entry_price": 10.21,
      "allocated_usd": 500,
      "shares": 48.9716,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 8.68,
      "stop_loss": 10.41,
      "max_hold_date": "2026-08-21",
      "daily_prices": {
        "2026-08-20": {
          "open": 9.33,
          "high": 9.65,
          "low": 9.19,
          "close": 9.42,
          "pnl_pct": 7.74
        },
        "2026-08-21": {
          "open": 9.5,
          "high": 10.0,
          "low": 9.21,
          "close": 9.99,
          "pnl_pct": 2.15
        }
      },
      "close_date": "2026-08-21",
      "close_price": 9.99,
      "final_pnl_pct": 2.15,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 5.1,
      "position_usd": 237.07
    },
    {
      "ticker": "TCMD",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-08-19",
      "entry_price": 23.85,
      "allocated_usd": 500,
      "shares": 20.9644,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 20.27,
      "stop_loss": 24.33,
      "max_hold_date": "2026-08-21",
      "daily_prices": {
        "2026-08-20": {
          "open": 23.43,
          "high": 23.9,
          "low": 23.03,
          "close": 23.43,
          "pnl_pct": 1.76
        },
        "2026-08-21": {
          "open": 23.57,
          "high": 23.94,
          "low": 23.15,
          "close": 23.82,
          "pnl_pct": 0.13
        }
      },
      "close_date": "2026-08-21",
      "close_price": 23.82,
      "final_pnl_pct": 0.13,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 0.31,
      "position_usd": 237.07
    },
    {
      "ticker": "TISI",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-08-19",
      "entry_price": 23.32,
      "allocated_usd": 500,
      "shares": 21.4408,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 19.82,
      "stop_loss": 23.79,
      "max_hold_date": "2026-08-21",
      "daily_prices": {
        "2026-08-20": {
          "open": 22.5,
          "high": 23.14,
          "low": 22.5,
          "close": 22.8,
          "pnl_pct": 2.23
        },
        "2026-08-21": {
          "open": 22.72,
          "high": 23.15,
          "low": 22.45,
          "close": 22.72,
          "pnl_pct": 2.57
        }
      },
      "close_date": "2026-08-21",
      "close_price": 22.72,
      "final_pnl_pct": 2.57,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 6.09,
      "position_usd": 237.07
    },
    {
      "ticker": "TCMD",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-08-20",
      "entry_price": 23.6,
      "allocated_usd": 500,
      "shares": 21.1864,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 20.06,
      "stop_loss": 24.07,
      "max_hold_date": "2026-08-24",
      "daily_prices": {
        "2026-08-21": {
          "open": 23.57,
          "high": 23.94,
          "low": 23.15,
          "close": 23.82,
          "pnl_pct": -0.93
        },
        "2026-08-24": {
          "open": 23.98,
          "high": 24.14,
          "low": 22.95,
          "close": 23.36,
          "pnl_pct": -1.99
        }
      },
      "close_date": "2026-08-24",
      "close_price": 24.07,
      "final_pnl_pct": -1.99,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.72,
      "position_usd": 237.07
    },
    {
      "ticker": "SELF",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-08-24",
      "entry_price": 5.55,
      "allocated_usd": 500,
      "shares": 90.0901,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 4.72,
      "stop_loss": 5.66,
      "max_hold_date": "2026-08-26",
      "daily_prices": {
        "2026-08-25": {
          "open": 5.58,
          "high": 5.58,
          "low": 5.34,
          "close": 5.48,
          "pnl_pct": 1.26
        },
        "2026-08-26": {
          "open": 5.4,
          "high": 5.5,
          "low": 5.3,
          "close": 5.44,
          "pnl_pct": 1.98
        }
      },
      "close_date": "2026-08-26",
      "close_price": 5.44,
      "final_pnl_pct": 1.98,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 4.71,
      "position_usd": 237.75
    },
    {
      "ticker": "SCSC",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-08-24",
      "entry_price": 54.35,
      "allocated_usd": 500,
      "shares": 9.1996,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 62.5,
      "stop_loss": 53.26,
      "max_hold_date": "2026-08-26",
      "daily_prices": {
        "2026-08-25": {
          "open": 54.61,
          "high": 56.21,
          "low": 53.76,
          "close": 56.19,
          "pnl_pct": 3.39
        },
        "2026-08-26": {
          "open": 56.09,
          "high": 56.6,
          "low": 55.0,
          "close": 56.17,
          "pnl_pct": 3.35
        }
      },
      "close_date": "2026-08-26",
      "close_price": 56.17,
      "final_pnl_pct": 3.35,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 7.96,
      "position_usd": 237.75
    },
    {
      "ticker": "VIRT",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-08-24",
      "entry_price": 67.93,
      "allocated_usd": 500,
      "shares": 7.3605,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 57.74,
      "stop_loss": 69.29,
      "max_hold_date": "2026-08-26",
      "daily_prices": {
        "2026-08-25": {
          "open": 65.47,
          "high": 66.16,
          "low": 63.3,
          "close": 64.69,
          "pnl_pct": 4.77
        },
        "2026-08-26": {
          "open": 64.42,
          "high": 65.67,
          "low": 64.25,
          "close": 65.23,
          "pnl_pct": 3.97
        }
      },
      "close_date": "2026-08-26",
      "close_price": 65.23,
      "final_pnl_pct": 3.97,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 9.44,
      "position_usd": 237.75
    },
    {
      "ticker": "UTMD",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-08-24",
      "entry_price": 71.55,
      "allocated_usd": 500,
      "shares": 6.9881,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 60.82,
      "stop_loss": 72.98,
      "max_hold_date": "2026-08-26",
      "daily_prices": {
        "2026-08-25": {
          "open": 71.28,
          "high": 71.28,
          "low": 69.74,
          "close": 70.34,
          "pnl_pct": 1.69
        },
        "2026-08-26": {
          "open": 70.33,
          "high": 70.51,
          "low": 69.21,
          "close": 70.27,
          "pnl_pct": 1.79
        }
      },
      "close_date": "2026-08-26",
      "close_price": 70.27,
      "final_pnl_pct": 1.79,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 4.26,
      "position_usd": 237.75
    },
    {
      "ticker": "VIRT",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-08-26",
      "entry_price": 65.2,
      "allocated_usd": 500,
      "shares": 7.6687,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 55.42,
      "stop_loss": 66.5,
      "max_hold_date": "2026-08-28",
      "daily_prices": {
        "2026-08-27": {
          "open": 64.91,
          "high": 66.54,
          "low": 64.89,
          "close": 66.52,
          "pnl_pct": -1.99
        }
      },
      "close_date": "2026-08-27",
      "close_price": 66.5,
      "final_pnl_pct": -1.99,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.78,
      "position_usd": 240.39
    },
    {
      "ticker": "SCSC",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-08-26",
      "entry_price": 56.19,
      "allocated_usd": 500,
      "shares": 8.8984,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 64.62,
      "stop_loss": 55.07,
      "max_hold_date": "2026-08-28",
      "daily_prices": {
        "2026-08-27": {
          "open": 56.13,
          "high": 58.17,
          "low": 56.07,
          "close": 58.1,
          "pnl_pct": 3.4
        },
        "2026-08-28": {
          "open": 58.15,
          "high": 59.31,
          "low": 56.32,
          "close": 56.55,
          "pnl_pct": 0.64
        }
      },
      "close_date": "2026-08-28",
      "close_price": 56.55,
      "final_pnl_pct": 0.64,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 1.54,
      "position_usd": 240.39
    },
    {
      "ticker": "SELF",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-08-26",
      "entry_price": 5.65,
      "allocated_usd": 500,
      "shares": 88.4956,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 4.8,
      "stop_loss": 5.76,
      "max_hold_date": "2026-08-28",
      "daily_prices": {
        "2026-08-27": {
          "open": 5.52,
          "high": 5.52,
          "low": 5.26,
          "close": 5.43,
          "pnl_pct": 3.89
        },
        "2026-08-28": {
          "open": 5.46,
          "high": 5.53,
          "low": 5.29,
          "close": 5.33,
          "pnl_pct": 5.66
        }
      },
      "close_date": "2026-08-28",
      "close_price": 5.33,
      "final_pnl_pct": 5.66,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 13.61,
      "position_usd": 240.39
    },
    {
      "ticker": "EZPW",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-08-27",
      "entry_price": 33.9,
      "allocated_usd": 500,
      "shares": 14.7493,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 38.98,
      "stop_loss": 33.22,
      "max_hold_date": "2026-08-31",
      "daily_prices": {
        "2026-08-28": {
          "open": 34.5,
          "high": 34.87,
          "low": 32.8,
          "close": 33.0,
          "pnl_pct": -2.01
        }
      },
      "close_date": "2026-08-28",
      "close_price": 33.22,
      "final_pnl_pct": -2.01,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.82,
      "position_usd": 239.91
    },
    {
      "ticker": "SELF",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-08-27",
      "entry_price": 5.61,
      "allocated_usd": 500,
      "shares": 89.1266,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 4.77,
      "stop_loss": 5.72,
      "max_hold_date": "2026-08-31",
      "daily_prices": {
        "2026-08-28": {
          "open": 5.46,
          "high": 5.53,
          "low": 5.29,
          "close": 5.33,
          "pnl_pct": 4.99
        },
        "2026-08-31": {
          "open": 5.32,
          "high": 5.43,
          "low": 5.09,
          "close": 5.09,
          "pnl_pct": 9.27
        }
      },
      "close_date": "2026-08-31",
      "close_price": 5.09,
      "final_pnl_pct": 9.27,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 22.24,
      "position_usd": 239.91
    },
    {
      "ticker": "URBN",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-08-28",
      "entry_price": 81.09,
      "allocated_usd": 500,
      "shares": 6.166,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 68.93,
      "stop_loss": 82.71,
      "max_hold_date": "2026-09-01",
      "daily_prices": {
        "2026-08-31": {
          "open": 80.44,
          "high": 81.33,
          "low": 79.11,
          "close": 80.69,
          "pnl_pct": 0.49
        },
        "2026-09-01": {
          "open": 79.12,
          "high": 80.5,
          "low": 76.87,
          "close": 79.29,
          "pnl_pct": 2.22
        }
      },
      "close_date": "2026-09-01",
      "close_price": 79.29,
      "final_pnl_pct": 2.22,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 5.35,
      "position_usd": 240.94
    },
    {
      "ticker": "ITIC",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-08-28",
      "entry_price": 299.34,
      "allocated_usd": 500,
      "shares": 1.6703,
      "actual_position_usd": 499.99,
      "entry_commission": 1.0,
      "take_profit": 254.44,
      "stop_loss": 305.33,
      "max_hold_date": "2026-09-01",
      "daily_prices": {
        "2026-08-31": {
          "open": 275.02,
          "high": 277.2,
          "low": 268.88,
          "close": 271.97,
          "pnl_pct": 9.14
        },
        "2026-09-01": {
          "open": 272.82,
          "high": 276.03,
          "low": 270.54,
          "close": 271.58,
          "pnl_pct": 9.27
        }
      },
      "close_date": "2026-09-01",
      "close_price": 271.58,
      "final_pnl_pct": 9.27,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 22.34,
      "position_usd": 240.94
    },
    {
      "ticker": "TISI",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-08-31",
      "entry_price": 24.74,
      "allocated_usd": 500,
      "shares": 20.2102,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 21.03,
      "stop_loss": 25.23,
      "max_hold_date": "2026-09-02",
      "daily_prices": {
        "2026-09-01": {
          "open": 24.75,
          "high": 25.25,
          "low": 24.28,
          "close": 24.75,
          "pnl_pct": -1.98
        }
      },
      "close_date": "2026-09-01",
      "close_price": 25.23,
      "final_pnl_pct": -1.98,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.81,
      "position_usd": 243.17
    },
    {
      "ticker": "MVBF",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-08-31",
      "entry_price": 30.43,
      "allocated_usd": 500,
      "shares": 16.4312,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 25.87,
      "stop_loss": 31.04,
      "max_hold_date": "2026-09-02",
      "daily_prices": {
        "2026-09-01": {
          "open": 29.84,
          "high": 30.1,
          "low": 29.59,
          "close": 30.03,
          "pnl_pct": 1.31
        },
        "2026-09-02": {
          "open": 30.18,
          "high": 31.04,
          "low": 30.0,
          "close": 30.62,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-09-02",
      "close_price": 31.04,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.86,
      "position_usd": 243.17
    },
    {
      "ticker": "TISI",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-09-01",
      "entry_price": 24.7,
      "allocated_usd": 500,
      "shares": 20.2429,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 20.99,
      "stop_loss": 25.19,
      "max_hold_date": "2026-09-03",
      "daily_prices": {
        "2026-09-02": {
          "open": 24.59,
          "high": 26.76,
          "low": 24.3,
          "close": 26.52,
          "pnl_pct": -1.98
        }
      },
      "close_date": "2026-09-02",
      "close_price": 25.19,
      "final_pnl_pct": -1.98,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.86,
      "position_usd": 245.45
    },
    {
      "ticker": "MVBF",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-09-01",
      "entry_price": 30.07,
      "allocated_usd": 500,
      "shares": 16.6279,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 34.58,
      "stop_loss": 29.47,
      "max_hold_date": "2026-09-03",
      "daily_prices": {
        "2026-09-02": {
          "open": 30.18,
          "high": 31.04,
          "low": 30.0,
          "close": 30.62,
          "pnl_pct": 1.83
        },
        "2026-09-03": {
          "open": 30.88,
          "high": 31.0,
          "low": 30.61,
          "close": 30.68,
          "pnl_pct": 2.03
        }
      },
      "close_date": "2026-09-03",
      "close_price": 30.68,
      "final_pnl_pct": 2.03,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 4.98,
      "position_usd": 245.45
    },
    {
      "ticker": "IPGP",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-09-01",
      "entry_price": 76.97,
      "allocated_usd": 500,
      "shares": 6.496,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 65.42,
      "stop_loss": 78.51,
      "max_hold_date": "2026-09-03",
      "daily_prices": {
        "2026-09-02": {
          "open": 75.21,
          "high": 77.03,
          "low": 73.95,
          "close": 76.48,
          "pnl_pct": 0.64
        },
        "2026-09-03": {
          "open": 76.48,
          "high": 77.86,
          "low": 75.18,
          "close": 76.46,
          "pnl_pct": 0.66
        }
      },
      "close_date": "2026-09-03",
      "close_price": 76.46,
      "final_pnl_pct": 0.66,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 1.62,
      "position_usd": 245.45
    },
    {
      "ticker": "URBN",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-09-02",
      "entry_price": 79.29,
      "allocated_usd": 500,
      "shares": 6.306,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 91.18,
      "stop_loss": 77.7,
      "max_hold_date": "2026-09-04",
      "daily_prices": {
        "2026-09-03": {
          "open": 79.93,
          "high": 81.37,
          "low": 78.41,
          "close": 80.58,
          "pnl_pct": 1.63
        },
        "2026-09-04": {
          "open": 79.55,
          "high": 81.37,
          "low": 79.51,
          "close": 80.97,
          "pnl_pct": 2.12
        }
      },
      "close_date": "2026-09-04",
      "close_price": 80.97,
      "final_pnl_pct": 2.12,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 5.18,
      "position_usd": 244.48
    },
    {
      "ticker": "XNCR",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-09-02",
      "entry_price": 27.91,
      "allocated_usd": 500,
      "shares": 17.9147,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 23.72,
      "stop_loss": 28.47,
      "max_hold_date": "2026-09-04",
      "daily_prices": {
        "2026-09-03": {
          "open": 27.18,
          "high": 27.23,
          "low": 26.06,
          "close": 26.62,
          "pnl_pct": 4.62
        },
        "2026-09-04": {
          "open": 26.05,
          "high": 26.76,
          "low": 25.4,
          "close": 26.61,
          "pnl_pct": 4.66
        }
      },
      "close_date": "2026-09-04",
      "close_price": 26.61,
      "final_pnl_pct": 4.66,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 11.39,
      "position_usd": 244.48
    },
    {
      "ticker": "POWI",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-09-03",
      "entry_price": 50.3,
      "allocated_usd": 500,
      "shares": 9.9404,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 42.75,
      "stop_loss": 51.31,
      "max_hold_date": "2026-09-07",
      "daily_prices": {
        "2026-09-04": {
          "open": 50.75,
          "high": 51.44,
          "low": 49.52,
          "close": 50.2,
          "pnl_pct": -2.01
        }
      },
      "close_date": "2026-09-04",
      "close_price": 51.31,
      "final_pnl_pct": -2.01,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.93,
      "position_usd": 245.14
    },
    {
      "ticker": "SWKS",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-09-04",
      "entry_price": 73.48,
      "allocated_usd": 500,
      "shares": 6.8046,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 84.5,
      "stop_loss": 72.01,
      "max_hold_date": "2026-09-08",
      "daily_prices": {
        "2026-09-08": {
          "open": 75.0,
          "high": 75.85,
          "low": 73.5,
          "close": 75.38,
          "pnl_pct": 2.59
        }
      },
      "close_date": "2026-09-08",
      "close_price": 75.38,
      "final_pnl_pct": 2.59,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 6.38,
      "position_usd": 246.31
    },
    {
      "ticker": "AOUT",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-09-04",
      "entry_price": 14.09,
      "allocated_usd": 500,
      "shares": 35.4862,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 16.2,
      "stop_loss": 13.81,
      "max_hold_date": "2026-09-08",
      "daily_prices": {
        "2026-09-08": {
          "open": 14.65,
          "high": 16.09,
          "low": 13.85,
          "close": 14.77,
          "pnl_pct": 4.83
        }
      },
      "close_date": "2026-09-08",
      "close_price": 14.77,
      "final_pnl_pct": 4.83,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 11.9,
      "position_usd": 246.31
    },
    {
      "ticker": "MTRX",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-09-04",
      "entry_price": 10.31,
      "allocated_usd": 500,
      "shares": 48.4966,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 8.76,
      "stop_loss": 10.52,
      "max_hold_date": "2026-09-08",
      "daily_prices": {
        "2026-09-08": {
          "open": 10.6,
          "high": 10.9,
          "low": 10.6,
          "close": 10.81,
          "pnl_pct": -2.04
        }
      },
      "close_date": "2026-09-08",
      "close_price": 10.52,
      "final_pnl_pct": -2.04,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -5.02,
      "position_usd": 246.31
    },
    {
      "ticker": "DAKT",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-09-04",
      "entry_price": 19.15,
      "allocated_usd": 500,
      "shares": 26.1097,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 16.28,
      "stop_loss": 19.53,
      "max_hold_date": "2026-09-08",
      "daily_prices": {
        "2026-09-08": {
          "open": 19.34,
          "high": 19.95,
          "low": 19.34,
          "close": 19.67,
          "pnl_pct": -1.98
        }
      },
      "close_date": "2026-09-08",
      "close_price": 19.53,
      "final_pnl_pct": -1.98,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.88,
      "position_usd": 246.31
    },
    {
      "ticker": "ANDE",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-09-08",
      "entry_price": 71.23,
      "allocated_usd": 500,
      "shares": 7.0195,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 81.91,
      "stop_loss": 69.81,
      "max_hold_date": "2026-09-10",
      "daily_prices": {
        "2026-09-09": {
          "open": 71.04,
          "high": 71.78,
          "low": 69.61,
          "close": 71.1,
          "pnl_pct": -1.99
        }
      },
      "close_date": "2026-09-09",
      "close_price": 69.81,
      "final_pnl_pct": -1.99,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.92,
      "position_usd": 247.14
    },
    {
      "ticker": "SWBI",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-09-08",
      "entry_price": 13.08,
      "allocated_usd": 500,
      "shares": 38.2263,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 11.12,
      "stop_loss": 13.34,
      "max_hold_date": "2026-09-10",
      "daily_prices": {
        "2026-09-09": {
          "open": 12.89,
          "high": 13.29,
          "low": 12.81,
          "close": 13.16,
          "pnl_pct": -0.61
        },
        "2026-09-10": {
          "open": 13.07,
          "high": 13.1,
          "low": 12.88,
          "close": 13.05,
          "pnl_pct": 0.23
        }
      },
      "close_date": "2026-09-10",
      "close_price": 13.05,
      "final_pnl_pct": 0.23,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 0.57,
      "position_usd": 247.14
    },
    {
      "ticker": "ATRC",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-09-09",
      "entry_price": 53.73,
      "allocated_usd": 500,
      "shares": 9.3058,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 45.67,
      "stop_loss": 54.8,
      "max_hold_date": "2026-09-11",
      "daily_prices": {
        "2026-09-10": {
          "open": 52.31,
          "high": 53.66,
          "low": 51.86,
          "close": 52.96,
          "pnl_pct": 1.43
        },
        "2026-09-11": {
          "open": 53.53,
          "high": 55.16,
          "low": 53.52,
          "close": 54.54,
          "pnl_pct": -1.99
        }
      },
      "close_date": "2026-09-11",
      "close_price": 54.8,
      "final_pnl_pct": -1.99,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.91,
      "position_usd": 246.65
    },
    {
      "ticker": "TISI",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-09-09",
      "entry_price": 27.0,
      "allocated_usd": 500,
      "shares": 18.5185,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 22.95,
      "stop_loss": 27.54,
      "max_hold_date": "2026-09-11",
      "daily_prices": {
        "2026-09-10": {
          "open": 26.67,
          "high": 26.85,
          "low": 26.31,
          "close": 26.52,
          "pnl_pct": 1.78
        },
        "2026-09-11": {
          "open": 27.54,
          "high": 27.54,
          "low": 25.74,
          "close": 25.86,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-09-11",
      "close_price": 27.54,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.93,
      "position_usd": 246.65
    },
    {
      "ticker": "ATRC",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-09-10",
      "entry_price": 53.03,
      "allocated_usd": 500,
      "shares": 9.4286,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 45.08,
      "stop_loss": 54.09,
      "max_hold_date": "2026-09-14",
      "daily_prices": {
        "2026-09-11": {
          "open": 53.53,
          "high": 55.16,
          "low": 53.52,
          "close": 54.54,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-09-11",
      "close_price": 54.09,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.93,
      "position_usd": 246.71
    },
    {
      "ticker": "SWBI",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-09-10",
      "entry_price": 13.4,
      "allocated_usd": 500,
      "shares": 37.3134,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 11.39,
      "stop_loss": 13.67,
      "max_hold_date": "2026-09-14",
      "daily_prices": {
        "2026-09-11": {
          "open": 13.16,
          "high": 13.22,
          "low": 12.81,
          "close": 12.92,
          "pnl_pct": 3.58
        },
        "2026-09-14": {
          "open": 12.94,
          "high": 12.99,
          "low": 12.7,
          "close": 12.97,
          "pnl_pct": 3.21
        }
      },
      "close_date": "2026-09-14",
      "close_price": 12.97,
      "final_pnl_pct": 3.21,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 7.92,
      "position_usd": 246.71
    },
    {
      "ticker": "TBBK",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-09-11",
      "entry_price": 50.87,
      "allocated_usd": 500,
      "shares": 9.829,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 58.5,
      "stop_loss": 49.85,
      "max_hold_date": "2026-09-15",
      "daily_prices": {
        "2026-09-14": {
          "open": 50.45,
          "high": 51.0,
          "low": 49.6,
          "close": 50.23,
          "pnl_pct": -2.01
        }
      },
      "close_date": "2026-09-14",
      "close_price": 49.85,
      "final_pnl_pct": -2.01,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.93,
      "position_usd": 245.23
    },
    {
      "ticker": "SWBI",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-09-11",
      "entry_price": 13.13,
      "allocated_usd": 500,
      "shares": 38.0807,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 11.16,
      "stop_loss": 13.39,
      "max_hold_date": "2026-09-15",
      "daily_prices": {
        "2026-09-14": {
          "open": 12.94,
          "high": 12.99,
          "low": 12.7,
          "close": 12.97,
          "pnl_pct": 1.22
        },
        "2026-09-15": {
          "open": 12.97,
          "high": 12.97,
          "low": 12.71,
          "close": 12.87,
          "pnl_pct": 1.98
        }
      },
      "close_date": "2026-09-15",
      "close_price": 12.87,
      "final_pnl_pct": 1.98,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 4.86,
      "position_usd": 245.23
    },
    {
      "ticker": "AOUT",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-09-11",
      "entry_price": 15.55,
      "allocated_usd": 500,
      "shares": 32.1543,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 13.22,
      "stop_loss": 15.86,
      "max_hold_date": "2026-09-15",
      "daily_prices": {
        "2026-09-14": {
          "open": 15.67,
          "high": 15.68,
          "low": 15.14,
          "close": 15.23,
          "pnl_pct": 2.06
        },
        "2026-09-15": {
          "open": 15.36,
          "high": 15.41,
          "low": 14.92,
          "close": 15.31,
          "pnl_pct": 1.54
        }
      },
      "close_date": "2026-09-15",
      "close_price": 15.31,
      "final_pnl_pct": 1.54,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 3.78,
      "position_usd": 245.23
    },
    {
      "ticker": "SWKS",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-09-14",
      "entry_price": 88.35,
      "allocated_usd": 500,
      "shares": 5.6593,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 75.1,
      "stop_loss": 90.12,
      "max_hold_date": "2026-09-16",
      "daily_prices": {
        "2026-09-15": {
          "open": 80.54,
          "high": 90.31,
          "low": 79.43,
          "close": 90.0,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-09-15",
      "close_price": 90.12,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.91,
      "position_usd": 245.53
    },
    {
      "ticker": "TBBK",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-09-14",
      "entry_price": 50.63,
      "allocated_usd": 500,
      "shares": 9.8756,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 43.04,
      "stop_loss": 51.64,
      "max_hold_date": "2026-09-16",
      "daily_prices": {
        "2026-09-15": {
          "open": 50.49,
          "high": 51.31,
          "low": 49.92,
          "close": 50.03,
          "pnl_pct": 1.19
        },
        "2026-09-16": {
          "open": 50.37,
          "high": 51.0,
          "low": 49.8,
          "close": 50.73,
          "pnl_pct": -0.2
        }
      },
      "close_date": "2026-09-16",
      "close_price": 50.73,
      "final_pnl_pct": -0.2,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -0.49,
      "position_usd": 245.53
    },
    {
      "ticker": "ATRC",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-09-15",
      "entry_price": 55.79,
      "allocated_usd": 500,
      "shares": 8.9622,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 47.42,
      "stop_loss": 56.91,
      "max_hold_date": "2026-09-17",
      "daily_prices": {
        "2026-09-16": {
          "open": 55.66,
          "high": 57.25,
          "low": 55.66,
          "close": 57.14,
          "pnl_pct": -2.01
        }
      },
      "close_date": "2026-09-16",
      "close_price": 56.91,
      "final_pnl_pct": -2.01,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.94,
      "position_usd": 245.9
    },
    {
      "ticker": "TBBK",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-09-15",
      "entry_price": 50.23,
      "allocated_usd": 500,
      "shares": 9.9542,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 42.7,
      "stop_loss": 51.23,
      "max_hold_date": "2026-09-17",
      "daily_prices": {
        "2026-09-16": {
          "open": 50.37,
          "high": 51.0,
          "low": 49.8,
          "close": 50.73,
          "pnl_pct": -1.0
        },
        "2026-09-17": {
          "open": 51.0,
          "high": 51.25,
          "low": 49.89,
          "close": 50.65,
          "pnl_pct": -1.99
        }
      },
      "close_date": "2026-09-17",
      "close_price": 51.23,
      "final_pnl_pct": -1.99,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.89,
      "position_usd": 245.9
    },
    {
      "ticker": "FEIM",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-09-15",
      "entry_price": 85.5,
      "allocated_usd": 500,
      "shares": 5.848,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 72.67,
      "stop_loss": 87.21,
      "max_hold_date": "2026-09-17",
      "daily_prices": {
        "2026-09-16": {
          "open": 85.83,
          "high": 86.6,
          "low": 82.51,
          "close": 84.6,
          "pnl_pct": 1.05
        },
        "2026-09-17": {
          "open": 85.81,
          "high": 87.0,
          "low": 83.0,
          "close": 83.82,
          "pnl_pct": 1.96
        }
      },
      "close_date": "2026-09-17",
      "close_price": 83.82,
      "final_pnl_pct": 1.96,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 4.82,
      "position_usd": 245.9
    },
    {
      "ticker": "FEIM",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-09-16",
      "entry_price": 85.05,
      "allocated_usd": 500,
      "shares": 5.8789,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 72.29,
      "stop_loss": 86.75,
      "max_hold_date": "2026-09-18",
      "daily_prices": {
        "2026-09-17": {
          "open": 85.81,
          "high": 87.0,
          "low": 83.0,
          "close": 83.82,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-09-17",
      "close_price": 86.75,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.91,
      "position_usd": 245.36
    },
    {
      "ticker": "SWKS",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-09-16",
      "entry_price": 90.0,
      "allocated_usd": 500,
      "shares": 5.5556,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 76.5,
      "stop_loss": 91.8,
      "max_hold_date": "2026-09-18",
      "daily_prices": {
        "2026-09-17": {
          "open": 86.76,
          "high": 91.46,
          "low": 84.44,
          "close": 91.32,
          "pnl_pct": -1.47
        },
        "2026-09-18": {
          "open": 92.05,
          "high": 92.05,
          "low": 87.48,
          "close": 88.76,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-09-18",
      "close_price": 91.8,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.91,
      "position_usd": 245.36
    },
    {
      "ticker": "FEIM",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-09-17",
      "entry_price": 84.6,
      "allocated_usd": 500,
      "shares": 5.9102,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 97.29,
      "stop_loss": 82.91,
      "max_hold_date": "2026-09-21",
      "daily_prices": {
        "2026-09-18": {
          "open": 83.82,
          "high": 86.15,
          "low": 83.08,
          "close": 85.53,
          "pnl_pct": 1.1
        },
        "2026-09-21": {
          "open": 85.68,
          "high": 89.6,
          "low": 85.54,
          "close": 89.0,
          "pnl_pct": 5.2
        }
      },
      "close_date": "2026-09-21",
      "close_price": 89.0,
      "final_pnl_pct": 5.2,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 12.73,
      "position_usd": 244.86
    },
    {
      "ticker": "ATRC",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-09-18",
      "entry_price": 58.79,
      "allocated_usd": 500,
      "shares": 8.5048,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 49.97,
      "stop_loss": 59.97,
      "max_hold_date": "2026-09-22",
      "daily_prices": {
        "2026-09-21": {
          "open": 58.23,
          "high": 59.11,
          "low": 56.97,
          "close": 58.32,
          "pnl_pct": 0.8
        },
        "2026-09-22": {
          "open": 58.62,
          "high": 59.69,
          "low": 57.94,
          "close": 58.83,
          "pnl_pct": -0.07
        }
      },
      "close_date": "2026-09-22",
      "close_price": 58.83,
      "final_pnl_pct": -0.07,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -0.17,
      "position_usd": 244.37
    },
    {
      "ticker": "STNG",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-09-18",
      "entry_price": 88.47,
      "allocated_usd": 500,
      "shares": 5.6516,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 75.2,
      "stop_loss": 90.24,
      "max_hold_date": "2026-09-22",
      "daily_prices": {
        "2026-09-21": {
          "open": 84.93,
          "high": 89.01,
          "low": 83.97,
          "close": 85.44,
          "pnl_pct": 3.42
        },
        "2026-09-22": {
          "open": 82.25,
          "high": 84.26,
          "low": 81.26,
          "close": 81.59,
          "pnl_pct": 7.78
        }
      },
      "close_date": "2026-09-22",
      "close_price": 81.59,
      "final_pnl_pct": 7.78,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 19.01,
      "position_usd": 244.37
    },
    {
      "ticker": "HRMY",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-09-21",
      "entry_price": 42.02,
      "allocated_usd": 500,
      "shares": 11.8991,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 48.32,
      "stop_loss": 41.18,
      "max_hold_date": "2026-09-23",
      "daily_prices": {
        "2026-09-22": {
          "open": 42.1,
          "high": 42.37,
          "low": 41.36,
          "close": 41.53,
          "pnl_pct": -1.17
        },
        "2026-09-23": {
          "open": 41.61,
          "high": 42.08,
          "low": 39.72,
          "close": 40.48,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-09-23",
      "close_price": 41.18,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.91,
      "position_usd": 245.64
    },
    {
      "ticker": "NSIT",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-09-22",
      "entry_price": 156.7,
      "allocated_usd": 500,
      "shares": 3.1908,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 180.2,
      "stop_loss": 153.57,
      "max_hold_date": "2026-09-24",
      "daily_prices": {
        "2026-09-23": {
          "open": 157.02,
          "high": 162.22,
          "low": 156.63,
          "close": 158.25,
          "pnl_pct": 0.99
        },
        "2026-09-24": {
          "open": 157.09,
          "high": 161.57,
          "low": 154.46,
          "close": 159.73,
          "pnl_pct": 1.93
        }
      },
      "close_date": "2026-09-24",
      "close_price": 159.73,
      "final_pnl_pct": 1.93,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 4.78,
      "position_usd": 247.53
    },
    {
      "ticker": "TISI",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-09-22",
      "entry_price": 28.01,
      "allocated_usd": 500,
      "shares": 17.8508,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 32.21,
      "stop_loss": 27.45,
      "max_hold_date": "2026-09-24",
      "daily_prices": {
        "2026-09-23": {
          "open": 28.65,
          "high": 29.0,
          "low": 28.62,
          "close": 28.9,
          "pnl_pct": 3.18
        },
        "2026-09-24": {
          "open": 28.84,
          "high": 29.57,
          "low": 28.84,
          "close": 28.97,
          "pnl_pct": 3.43
        }
      },
      "close_date": "2026-09-24",
      "close_price": 28.97,
      "final_pnl_pct": 3.43,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 8.49,
      "position_usd": 247.53
    },
    {
      "ticker": "INFU",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-09-24",
      "entry_price": 12.7,
      "allocated_usd": 500,
      "shares": 39.3701,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 14.6,
      "stop_loss": 12.45,
      "max_hold_date": "2026-09-28",
      "daily_prices": {
        "2026-09-25": {
          "open": 12.69,
          "high": 12.8,
          "low": 12.47,
          "close": 12.71,
          "pnl_pct": 0.08
        },
        "2026-09-28": {
          "open": 12.69,
          "high": 12.89,
          "low": 12.59,
          "close": 12.87,
          "pnl_pct": 1.34
        }
      },
      "close_date": "2026-09-28",
      "close_price": 12.87,
      "final_pnl_pct": 1.34,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 3.33,
      "position_usd": 248.36
    },
    {
      "ticker": "MBIN",
      "name": "",
      "action": "BUY",
      "signal_date": "2026-09-24",
      "entry_price": 51.37,
      "allocated_usd": 500,
      "shares": 9.7333,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 59.08,
      "stop_loss": 50.34,
      "max_hold_date": "2026-09-28",
      "daily_prices": {
        "2026-09-25": {
          "open": 52.16,
          "high": 52.67,
          "low": 51.86,
          "close": 51.97,
          "pnl_pct": 1.17
        },
        "2026-09-28": {
          "open": 51.81,
          "high": 52.01,
          "low": 51.33,
          "close": 51.42,
          "pnl_pct": 0.1
        }
      },
      "close_date": "2026-09-28",
      "close_price": 51.42,
      "final_pnl_pct": 0.1,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 0.25,
      "position_usd": 248.36
    },
    {
      "ticker": "TISI",
      "name": "",
      "action": "SELL",
      "signal_date": "2026-09-24",
      "entry_price": 28.9,
      "allocated_usd": 500,
      "shares": 17.301,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 24.56,
      "stop_loss": 29.48,
      "max_hold_date": "2026-09-28",
      "daily_prices": {
        "2026-09-25": {
          "open": 28.87,
          "high": 29.08,
          "low": 28.65,
          "close": 29.06,
          "pnl_pct": -0.55
        },
        "2026-09-28": {
          "open": 28.7,
          "high": 29.01,
          "low": 28.0,
          "close": 28.47,
          "pnl_pct": 1.49
        }
      },
      "close_date": "2026-09-28",
      "close_price": 28.47,
      "final_pnl_pct": 1.49,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 3.7,
      "position_usd": 248.36
    }
  ],
  "_note": "H-DS 模拟盘：DeepSeek(V4-pro) 信号 + H 出场规则(TP15/SL2/2日/gap1.0)。与 Plan H(Haiku信号+同规则)头对头比模型。仅A/B对比,不是真实交易方案。",
  "stats": {
    "total_trades": 153,
    "win_trades": 88,
    "win_rate": 57.5,
    "total_realized_pnl_usd": 490.91,
    "open_unrealized_pnl_usd": 16.04,
    "portfolio_value": 2506.95,
    "total_commission_usd": 306.0,
    "skipped_gap": 98,
    "skipped_zero_shares": 0,
    "skipped_no_cash": 30,
    "updated_at": "2026-12-21"
  }
};
