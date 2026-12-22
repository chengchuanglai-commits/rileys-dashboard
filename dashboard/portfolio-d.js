// Plan D 模拟盘持仓 — 每日自动更新
window.PORTFOLIO_D = {
  "capital_usd": 2000,
  "open_positions": [
    {
      "ticker": "TCNNF",
      "name": "TCNNF",
      "action": "SELL",
      "signal_date": "2026-06-09",
      "entry_price": 12.36,
      "allocated_usd": 500,
      "shares": 40,
      "actual_position_usd": 494.4,
      "entry_commission": 1.0,
      "take_profit": 10.51,
      "stop_loss": 12.73,
      "max_hold_date": "2026-06-11",
      "daily_prices": {}
    }
  ],
  "closed_positions": [
    {
      "ticker": "UCTT",
      "name": "Ultra Clean Holdings Inc.",
      "action": "BUY",
      "signal_date": "2026-05-27",
      "entry_price": 87.46,
      "allocated_usd": 500,
      "shares": 5,
      "actual_position_usd": 437.3,
      "entry_commission": 1.0,
      "take_profit": 100.58,
      "stop_loss": 84.84,
      "max_hold_date": "2026-05-29",
      "daily_prices": {
        "2026-05-28": {
          "open": 90.38,
          "high": 90.8,
          "low": 84.35,
          "close": 87.29,
          "pnl_pct": -3.0
        }
      },
      "close_date": "2026-05-28",
      "close_price": 84.84,
      "final_pnl_pct": -3.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -15.12
    },
    {
      "ticker": "WTTR",
      "name": "Select Water Solutions Inc.",
      "action": "SELL",
      "signal_date": "2026-05-27",
      "entry_price": 19.35,
      "allocated_usd": 500,
      "shares": 25,
      "actual_position_usd": 483.75,
      "entry_commission": 1.0,
      "take_profit": 16.45,
      "stop_loss": 19.93,
      "max_hold_date": "2026-05-29",
      "daily_prices": {
        "2026-05-28": {
          "open": 18.64,
          "high": 18.73,
          "low": 17.94,
          "close": 18.0,
          "pnl_pct": 6.98
        },
        "2026-05-29": {
          "open": 18.05,
          "high": 18.22,
          "low": 17.68,
          "close": 17.79,
          "pnl_pct": 8.06
        }
      },
      "close_date": "2026-05-29",
      "close_price": 17.79,
      "final_pnl_pct": 8.06,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 36.99
    },
    {
      "ticker": "MXL",
      "name": "MaxLinear Inc.",
      "action": "SELL",
      "signal_date": "2026-05-28",
      "entry_price": 101.1,
      "allocated_usd": 500,
      "shares": 4,
      "actual_position_usd": 404.4,
      "entry_commission": 1.0,
      "take_profit": 85.93,
      "stop_loss": 104.13,
      "max_hold_date": "2026-06-01",
      "daily_prices": {
        "2026-05-29": {
          "open": 99.24,
          "high": 99.86,
          "low": 85.64,
          "close": 92.93,
          "pnl_pct": 15.0
        }
      },
      "close_date": "2026-05-29",
      "close_price": 85.93,
      "final_pnl_pct": 15.0,
      "close_reason": "take_profit",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 58.66
    },
    {
      "ticker": "ALGT",
      "name": "Allegiant Travel Company",
      "action": "SELL",
      "signal_date": "2026-05-28",
      "entry_price": 91.0,
      "allocated_usd": 500,
      "shares": 5,
      "actual_position_usd": 455.0,
      "entry_commission": 1.0,
      "take_profit": 77.35,
      "stop_loss": 93.73,
      "max_hold_date": "2026-06-01",
      "daily_prices": {
        "2026-05-29": {
          "open": 90.73,
          "high": 93.68,
          "low": 89.87,
          "close": 91.61,
          "pnl_pct": -0.67
        },
        "2026-06-01": {
          "open": 88.79,
          "high": 89.99,
          "low": 85.02,
          "close": 89.16,
          "pnl_pct": 2.02
        }
      },
      "close_date": "2026-06-01",
      "close_price": 89.16,
      "final_pnl_pct": 2.02,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 7.19
    },
    {
      "ticker": "IMOS",
      "name": "ChipMOS Technologies",
      "action": "SELL",
      "signal_date": "2026-06-01",
      "entry_price": 67.75,
      "allocated_usd": 500,
      "shares": 7,
      "actual_position_usd": 474.25,
      "entry_commission": 1.0,
      "take_profit": 57.59,
      "stop_loss": 69.78,
      "max_hold_date": "2026-06-03",
      "daily_prices": {
        "2026-06-02": {
          "open": 63.27,
          "high": 63.9,
          "low": 60.95,
          "close": 63.77,
          "pnl_pct": 5.87
        },
        "2026-06-03": {
          "open": 62.68,
          "high": 62.68,
          "low": 60.37,
          "close": 61.94,
          "pnl_pct": 8.58
        }
      },
      "close_date": "2026-06-03",
      "close_price": 61.94,
      "final_pnl_pct": 8.58,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 38.69
    },
    {
      "ticker": "KLIC",
      "name": "Kulicke and Soffa Industries Inc.",
      "action": "SELL",
      "signal_date": "2026-06-03",
      "entry_price": 108.36,
      "allocated_usd": 500,
      "shares": 4,
      "actual_position_usd": 433.44,
      "entry_commission": 1.0,
      "take_profit": 92.11,
      "stop_loss": 111.61,
      "max_hold_date": "2026-06-05",
      "daily_prices": {
        "2026-06-04": {
          "open": 103.24,
          "high": 108.55,
          "low": 102.27,
          "close": 106.7,
          "pnl_pct": 1.53
        },
        "2026-06-05": {
          "open": 103.11,
          "high": 103.95,
          "low": 96.59,
          "close": 97.41,
          "pnl_pct": 10.11
        }
      },
      "close_date": "2026-06-05",
      "close_price": 97.41,
      "final_pnl_pct": 10.11,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 41.82
    },
    {
      "ticker": "LRCX",
      "name": "Lam Research Corporation",
      "action": "BUY",
      "signal_date": "2026-06-05",
      "entry_price": 318.5,
      "allocated_usd": 500,
      "shares": 1,
      "actual_position_usd": 318.5,
      "entry_commission": 1.0,
      "take_profit": 366.27,
      "stop_loss": 308.94,
      "max_hold_date": "2026-06-09",
      "daily_prices": {
        "2026-06-08": {
          "open": 317.48,
          "high": 329.57,
          "low": 313.94,
          "close": 323.36,
          "pnl_pct": 1.53
        },
        "2026-06-09": {
          "open": 334.37,
          "high": 347.92,
          "low": 304.98,
          "close": 326.06,
          "pnl_pct": -3.0
        }
      },
      "close_date": "2026-06-09",
      "close_price": 308.94,
      "final_pnl_pct": -3.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -11.55
    },
    {
      "ticker": "FLR",
      "name": "Fluor Corporation",
      "action": "SELL",
      "signal_date": "2026-06-05",
      "entry_price": 48.35,
      "allocated_usd": 500,
      "shares": 10,
      "actual_position_usd": 483.5,
      "entry_commission": 1.0,
      "take_profit": 41.1,
      "stop_loss": 49.8,
      "max_hold_date": "2026-06-09",
      "daily_prices": {
        "2026-06-08": {
          "open": 47.58,
          "high": 49.68,
          "low": 47.12,
          "close": 49.52,
          "pnl_pct": -2.42
        },
        "2026-06-09": {
          "open": 49.85,
          "high": 51.55,
          "low": 47.54,
          "close": 49.48,
          "pnl_pct": -3.0
        }
      },
      "close_date": "2026-06-09",
      "close_price": 49.8,
      "final_pnl_pct": -3.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -16.51
    },
    {
      "ticker": "TISI",
      "name": "TISI",
      "action": "SELL",
      "signal_date": "2026-06-08",
      "entry_price": 17.93,
      "allocated_usd": 500,
      "shares": 27,
      "actual_position_usd": 484.11,
      "entry_commission": 1.0,
      "take_profit": 15.24,
      "stop_loss": 18.47,
      "max_hold_date": "2026-06-10",
      "daily_prices": {
        "2026-06-09": {
          "open": 17.79,
          "high": 18.5,
          "low": 16.94,
          "close": 17.5,
          "pnl_pct": -3.01
        }
      },
      "close_date": "2026-06-09",
      "close_price": 18.47,
      "final_pnl_pct": -3.01,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -16.57
    },
    {
      "ticker": "VLGEA",
      "name": "VLGEA",
      "action": "SELL",
      "signal_date": "2026-06-08",
      "entry_price": 39.33,
      "allocated_usd": 500,
      "shares": 12,
      "actual_position_usd": 471.96,
      "entry_commission": 1.0,
      "take_profit": 33.43,
      "stop_loss": 40.51,
      "max_hold_date": "2026-06-10",
      "daily_prices": {
        "2026-06-09": {
          "open": 38.98,
          "high": 40.47,
          "low": 38.92,
          "close": 39.25,
          "pnl_pct": 0.2
        },
        "2026-06-10": {
          "open": 39.55,
          "high": 41.02,
          "low": 38.81,
          "close": 40.89,
          "pnl_pct": -3.0
        }
      },
      "close_date": "2026-06-10",
      "close_price": 40.51,
      "final_pnl_pct": -3.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -16.16
    },
    {
      "ticker": "STRS",
      "name": "STRS",
      "action": "SELL",
      "signal_date": "2026-06-09",
      "entry_price": 27.55,
      "allocated_usd": 500,
      "shares": 18,
      "actual_position_usd": 495.9,
      "entry_commission": 1.0,
      "take_profit": 23.42,
      "stop_loss": 28.38,
      "max_hold_date": "2026-06-11",
      "daily_prices": {
        "2026-06-10": {
          "open": 23.42,
          "high": 23.76,
          "low": 23.02,
          "close": 23.34,
          "pnl_pct": 14.99
        }
      },
      "close_date": "2026-06-10",
      "close_price": 23.42,
      "final_pnl_pct": 14.99,
      "close_reason": "take_profit",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 72.34
    },
    {
      "ticker": "PBHC",
      "name": "PBHC",
      "action": "SELL",
      "signal_date": "2026-06-11",
      "entry_price": 15.2,
      "allocated_usd": 500,
      "shares": 32,
      "actual_position_usd": 486.4,
      "entry_commission": 1.0,
      "take_profit": 12.92,
      "stop_loss": 15.66,
      "max_hold_date": "2026-06-15",
      "daily_prices": {
        "2026-06-12": {
          "open": 14.7,
          "high": 15.26,
          "low": 13.55,
          "close": 15.26,
          "pnl_pct": -0.39
        },
        "2026-06-15": {
          "open": 15.88,
          "high": 16.68,
          "low": 15.04,
          "close": 15.04,
          "pnl_pct": -3.03
        }
      },
      "close_date": "2026-06-15",
      "close_price": 15.66,
      "final_pnl_pct": -3.03,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -16.74
    },
    {
      "ticker": "MFIN",
      "name": "MFIN",
      "action": "SELL",
      "signal_date": "2026-06-11",
      "entry_price": 9.89,
      "allocated_usd": 500,
      "shares": 50,
      "actual_position_usd": 494.5,
      "entry_commission": 1.0,
      "take_profit": 8.41,
      "stop_loss": 10.19,
      "max_hold_date": "2026-06-15",
      "daily_prices": {
        "2026-06-12": {
          "open": 9.46,
          "high": 9.69,
          "low": 9.46,
          "close": 9.55,
          "pnl_pct": 3.44
        },
        "2026-06-15": {
          "open": 9.56,
          "high": 9.66,
          "low": 9.51,
          "close": 9.59,
          "pnl_pct": 3.03
        }
      },
      "close_date": "2026-06-15",
      "close_price": 9.59,
      "final_pnl_pct": 3.03,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 12.98
    },
    {
      "ticker": "ARCB",
      "name": "ARCB",
      "action": "SELL",
      "signal_date": "2026-06-12",
      "entry_price": 173.6,
      "allocated_usd": 500,
      "shares": 2,
      "actual_position_usd": 347.2,
      "entry_commission": 1.0,
      "take_profit": 147.56,
      "stop_loss": 178.81,
      "max_hold_date": "2026-06-16",
      "daily_prices": {
        "2026-06-15": {
          "open": 172.2,
          "high": 172.48,
          "low": 162.03,
          "close": 163.81,
          "pnl_pct": 5.64
        },
        "2026-06-16": {
          "open": 164.89,
          "high": 166.64,
          "low": 158.94,
          "close": 159.52,
          "pnl_pct": 8.11
        }
      },
      "close_date": "2026-06-16",
      "close_price": 159.52,
      "final_pnl_pct": 8.11,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 26.16
    },
    {
      "ticker": "MFIN",
      "name": "MFIN",
      "action": "SELL",
      "signal_date": "2026-06-15",
      "entry_price": 9.81,
      "allocated_usd": 500,
      "shares": 50,
      "actual_position_usd": 490.5,
      "entry_commission": 1.0,
      "take_profit": 8.34,
      "stop_loss": 10.1,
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
      "realized_pnl_usd": 24.98
    },
    {
      "ticker": "AMRX",
      "name": "AMRX",
      "action": "SELL",
      "signal_date": "2026-06-16",
      "entry_price": 16.24,
      "allocated_usd": 500,
      "shares": 30,
      "actual_position_usd": 487.2,
      "entry_commission": 1.0,
      "take_profit": 13.8,
      "stop_loss": 16.73,
      "max_hold_date": "2026-06-18",
      "daily_prices": {
        "2026-06-17": {
          "open": 16.25,
          "high": 16.55,
          "low": 16.18,
          "close": 16.28,
          "pnl_pct": -0.25
        },
        "2026-06-18": {
          "open": 16.47,
          "high": 16.61,
          "low": 15.73,
          "close": 16.21,
          "pnl_pct": 0.18
        }
      },
      "close_date": "2026-06-18",
      "close_price": 16.21,
      "final_pnl_pct": 0.18,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -1.12
    },
    {
      "ticker": "CTRE",
      "name": "CTRE",
      "action": "SELL",
      "signal_date": "2026-06-16",
      "entry_price": 37.04,
      "allocated_usd": 500,
      "shares": 13,
      "actual_position_usd": 481.52,
      "entry_commission": 1.0,
      "take_profit": 31.48,
      "stop_loss": 38.15,
      "max_hold_date": "2026-06-18",
      "daily_prices": {
        "2026-06-17": {
          "open": 36.29,
          "high": 36.3,
          "low": 35.53,
          "close": 35.65,
          "pnl_pct": 3.75
        },
        "2026-06-18": {
          "open": 35.84,
          "high": 36.37,
          "low": 35.33,
          "close": 36.32,
          "pnl_pct": 1.94
        }
      },
      "close_date": "2026-06-18",
      "close_price": 36.32,
      "final_pnl_pct": 1.94,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 7.34
    },
    {
      "ticker": "PBHC",
      "name": "PBHC",
      "action": "SELL",
      "signal_date": "2026-06-18",
      "entry_price": 15.84,
      "allocated_usd": 500,
      "shares": 31,
      "actual_position_usd": 491.04,
      "entry_commission": 1.0,
      "take_profit": 13.46,
      "stop_loss": 16.32,
      "max_hold_date": "2026-06-22",
      "daily_prices": {
        "2026-06-22": {
          "open": 16.19,
          "high": 16.2,
          "low": 15.72,
          "close": 16.0,
          "pnl_pct": -1.01
        }
      },
      "close_date": "2026-06-22",
      "close_price": 16.0,
      "final_pnl_pct": -1.01,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -6.96
    },
    {
      "ticker": "SBFG",
      "name": "SBFG",
      "action": "SELL",
      "signal_date": "2026-06-18",
      "entry_price": 22.51,
      "allocated_usd": 500,
      "shares": 22,
      "actual_position_usd": 495.22,
      "entry_commission": 1.0,
      "take_profit": 19.13,
      "stop_loss": 23.19,
      "max_hold_date": "2026-06-22",
      "daily_prices": {
        "2026-06-22": {
          "open": 22.75,
          "high": 22.82,
          "low": 22.28,
          "close": 22.77,
          "pnl_pct": -1.16
        }
      },
      "close_date": "2026-06-22",
      "close_price": 22.77,
      "final_pnl_pct": -1.16,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -7.74
    },
    {
      "ticker": "WSBC",
      "name": "WSBC",
      "action": "SELL",
      "signal_date": "2026-06-19",
      "entry_price": 36.29,
      "allocated_usd": 500,
      "shares": 13,
      "actual_position_usd": 471.77,
      "entry_commission": 1.0,
      "take_profit": 30.85,
      "stop_loss": 37.38,
      "max_hold_date": "2026-06-23",
      "daily_prices": {
        "2026-06-22": {
          "open": 35.38,
          "high": 36.11,
          "low": 35.38,
          "close": 35.96,
          "pnl_pct": 0.91
        },
        "2026-06-23": {
          "open": 35.86,
          "high": 36.61,
          "low": 35.86,
          "close": 36.53,
          "pnl_pct": -0.66
        }
      },
      "close_date": "2026-06-23",
      "close_price": 36.53,
      "final_pnl_pct": -0.66,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -5.11
    },
    {
      "ticker": "SWBI",
      "name": "SWBI",
      "action": "SELL",
      "signal_date": "2026-06-22",
      "entry_price": 16.08,
      "allocated_usd": 500,
      "shares": 31,
      "actual_position_usd": 498.48,
      "entry_commission": 1.0,
      "take_profit": 13.67,
      "stop_loss": 16.56,
      "max_hold_date": "2026-06-24",
      "daily_prices": {
        "2026-06-23": {
          "open": 15.75,
          "high": 17.04,
          "low": 15.6,
          "close": 16.23,
          "pnl_pct": -2.99
        }
      },
      "close_date": "2026-06-23",
      "close_price": 16.56,
      "final_pnl_pct": -2.99,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -16.9
    },
    {
      "ticker": "SNEX",
      "name": "SNEX",
      "action": "SELL",
      "signal_date": "2026-06-22",
      "entry_price": 139.01,
      "allocated_usd": 500,
      "shares": 3,
      "actual_position_usd": 417.03,
      "entry_commission": 1.0,
      "take_profit": 118.16,
      "stop_loss": 143.18,
      "max_hold_date": "2026-06-24",
      "daily_prices": {
        "2026-06-23": {
          "open": 90.28,
          "high": 94.18,
          "low": 89.83,
          "close": 91.96,
          "pnl_pct": 15.0
        }
      },
      "close_date": "2026-06-23",
      "close_price": 118.16,
      "final_pnl_pct": 15.0,
      "close_reason": "take_profit",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 60.55
    },
    {
      "ticker": "WSBC",
      "name": "WSBC",
      "action": "SELL",
      "signal_date": "2026-06-22",
      "entry_price": 36.29,
      "allocated_usd": 500,
      "shares": 13,
      "actual_position_usd": 471.77,
      "entry_commission": 1.0,
      "take_profit": 30.85,
      "stop_loss": 37.38,
      "max_hold_date": "2026-06-24",
      "daily_prices": {
        "2026-06-23": {
          "open": 35.86,
          "high": 36.61,
          "low": 35.86,
          "close": 36.53,
          "pnl_pct": -0.66
        },
        "2026-06-24": {
          "open": 36.53,
          "high": 37.33,
          "low": 36.18,
          "close": 37.1,
          "pnl_pct": -2.23
        }
      },
      "close_date": "2026-06-24",
      "close_price": 37.1,
      "final_pnl_pct": -2.23,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -12.52
    },
    {
      "ticker": "HOFT",
      "name": "HOFT",
      "action": "SELL",
      "signal_date": "2026-06-23",
      "entry_price": 17.0,
      "allocated_usd": 500,
      "shares": 29,
      "actual_position_usd": 493.0,
      "entry_commission": 1.0,
      "take_profit": 14.45,
      "stop_loss": 17.51,
      "max_hold_date": "2026-06-25",
      "daily_prices": {
        "2026-06-24": {
          "open": 17.06,
          "high": 17.3,
          "low": 16.53,
          "close": 16.75,
          "pnl_pct": 1.47
        },
        "2026-06-25": {
          "open": 16.88,
          "high": 17.14,
          "low": 16.61,
          "close": 16.85,
          "pnl_pct": 0.88
        }
      },
      "close_date": "2026-06-25",
      "close_price": 16.85,
      "final_pnl_pct": 0.88,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 2.34
    },
    {
      "ticker": "SWBI",
      "name": "SWBI",
      "action": "SELL",
      "signal_date": "2026-06-24",
      "entry_price": 16.67,
      "allocated_usd": 500,
      "shares": 29,
      "actual_position_usd": 483.43,
      "entry_commission": 1.0,
      "take_profit": 14.17,
      "stop_loss": 17.17,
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
      "realized_pnl_usd": 51.37
    },
    {
      "ticker": "OBT",
      "name": "OBT",
      "action": "SELL",
      "signal_date": "2026-06-24",
      "entry_price": 36.5,
      "allocated_usd": 500,
      "shares": 13,
      "actual_position_usd": 474.5,
      "entry_commission": 1.0,
      "take_profit": 31.02,
      "stop_loss": 37.59,
      "max_hold_date": "2026-06-26",
      "daily_prices": {
        "2026-06-25": {
          "open": 36.16,
          "high": 36.79,
          "low": 36.16,
          "close": 36.49,
          "pnl_pct": 0.03
        },
        "2026-06-26": {
          "open": 36.62,
          "high": 37.31,
          "low": 36.11,
          "close": 36.55,
          "pnl_pct": -0.14
        }
      },
      "close_date": "2026-06-26",
      "close_price": 36.55,
      "final_pnl_pct": -0.14,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -2.66
    },
    {
      "ticker": "LGND",
      "name": "LGND",
      "action": "SELL",
      "signal_date": "2026-07-02",
      "entry_price": 312.01,
      "allocated_usd": 500,
      "shares": 1,
      "actual_position_usd": 312.01,
      "entry_commission": 1.0,
      "take_profit": 265.21,
      "stop_loss": 321.37,
      "max_hold_date": "2026-07-06",
      "daily_prices": {
        "2026-07-06": {
          "open": 319.94,
          "high": 322.31,
          "low": 315.76,
          "close": 320.42,
          "pnl_pct": -3.0
        }
      },
      "close_date": "2026-07-06",
      "close_price": 321.37,
      "final_pnl_pct": -3.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -11.36
    },
    {
      "ticker": "MVBF",
      "name": "MVBF",
      "action": "SELL",
      "signal_date": "2026-07-02",
      "entry_price": 29.84,
      "allocated_usd": 500,
      "shares": 16,
      "actual_position_usd": 477.44,
      "entry_commission": 1.0,
      "take_profit": 25.36,
      "stop_loss": 30.74,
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
      "realized_pnl_usd": 18.82
    },
    {
      "ticker": "DGII",
      "name": "DGII",
      "action": "SELL",
      "signal_date": "2026-07-02",
      "entry_price": 74.12,
      "allocated_usd": 500,
      "shares": 6,
      "actual_position_usd": 444.72,
      "entry_commission": 1.0,
      "take_profit": 63.0,
      "stop_loss": 76.34,
      "max_hold_date": "2026-07-06",
      "daily_prices": {
        "2026-07-06": {
          "open": 72.21,
          "high": 75.31,
          "low": 72.05,
          "close": 73.22,
          "pnl_pct": 1.21
        }
      },
      "close_date": "2026-07-06",
      "close_price": 73.22,
      "final_pnl_pct": 1.21,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 3.38
    },
    {
      "ticker": "SKWD",
      "name": "SKWD",
      "action": "SELL",
      "signal_date": "2026-07-02",
      "entry_price": 59.51,
      "allocated_usd": 500,
      "shares": 8,
      "actual_position_usd": 476.08,
      "entry_commission": 1.0,
      "take_profit": 50.58,
      "stop_loss": 61.3,
      "max_hold_date": "2026-07-06",
      "daily_prices": {
        "2026-07-06": {
          "open": 61.0,
          "high": 61.37,
          "low": 59.29,
          "close": 60.2,
          "pnl_pct": -3.01
        }
      },
      "close_date": "2026-07-06",
      "close_price": 61.3,
      "final_pnl_pct": -3.01,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -16.33
    },
    {
      "ticker": "LGND",
      "name": "LGND",
      "action": "SELL",
      "signal_date": "2026-07-03",
      "entry_price": 319.55,
      "allocated_usd": 500,
      "shares": 1,
      "actual_position_usd": 319.55,
      "entry_commission": 1.0,
      "take_profit": 271.62,
      "stop_loss": 329.14,
      "max_hold_date": "2026-07-07",
      "daily_prices": {
        "2026-07-06": {
          "open": 319.94,
          "high": 322.31,
          "low": 315.76,
          "close": 320.42,
          "pnl_pct": -0.27
        },
        "2026-07-07": {
          "open": 317.97,
          "high": 323.3,
          "low": 312.74,
          "close": 319.43,
          "pnl_pct": 0.04
        }
      },
      "close_date": "2026-07-07",
      "close_price": 319.43,
      "final_pnl_pct": 0.04,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -1.87
    },
    {
      "ticker": "MVBF",
      "name": "MVBF",
      "action": "SELL",
      "signal_date": "2026-07-03",
      "entry_price": 29.41,
      "allocated_usd": 500,
      "shares": 17,
      "actual_position_usd": 499.97,
      "entry_commission": 1.0,
      "take_profit": 25.0,
      "stop_loss": 30.29,
      "max_hold_date": "2026-07-07",
      "daily_prices": {
        "2026-07-06": {
          "open": 28.9,
          "high": 29.39,
          "low": 28.33,
          "close": 28.54,
          "pnl_pct": 2.96
        },
        "2026-07-07": {
          "open": 28.77,
          "high": 28.93,
          "low": 28.21,
          "close": 28.25,
          "pnl_pct": 3.94
        }
      },
      "close_date": "2026-07-07",
      "close_price": 28.25,
      "final_pnl_pct": 3.94,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 17.7
    },
    {
      "ticker": "LGND",
      "name": "LGND",
      "action": "SELL",
      "signal_date": "2026-07-06",
      "entry_price": 319.55,
      "allocated_usd": 500,
      "shares": 1,
      "actual_position_usd": 319.55,
      "entry_commission": 1.0,
      "take_profit": 271.62,
      "stop_loss": 329.14,
      "max_hold_date": "2026-07-08",
      "daily_prices": {
        "2026-07-07": {
          "open": 317.97,
          "high": 323.3,
          "low": 312.74,
          "close": 319.43,
          "pnl_pct": 0.04
        },
        "2026-07-08": {
          "open": 321.91,
          "high": 326.63,
          "low": 311.73,
          "close": 314.88,
          "pnl_pct": 1.46
        }
      },
      "close_date": "2026-07-08",
      "close_price": 314.88,
      "final_pnl_pct": 1.46,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 2.67
    },
    {
      "ticker": "MVBF",
      "name": "MVBF",
      "action": "SELL",
      "signal_date": "2026-07-06",
      "entry_price": 29.41,
      "allocated_usd": 500,
      "shares": 17,
      "actual_position_usd": 499.97,
      "entry_commission": 1.0,
      "take_profit": 25.0,
      "stop_loss": 30.29,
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
      "realized_pnl_usd": 27.9
    },
    {
      "ticker": "SKWD",
      "name": "SKWD",
      "action": "SELL",
      "signal_date": "2026-07-09",
      "entry_price": 60.37,
      "allocated_usd": 500,
      "shares": 8,
      "actual_position_usd": 482.96,
      "entry_commission": 1.0,
      "take_profit": 51.31,
      "stop_loss": 62.18,
      "max_hold_date": "2026-07-13",
      "daily_prices": {
        "2026-07-10": {
          "open": 60.1,
          "high": 61.22,
          "low": 59.14,
          "close": 59.34,
          "pnl_pct": 1.71
        },
        "2026-07-13": {
          "open": 59.97,
          "high": 60.89,
          "low": 58.14,
          "close": 59.76,
          "pnl_pct": 1.01
        }
      },
      "close_date": "2026-07-13",
      "close_price": 59.76,
      "final_pnl_pct": 1.01,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 2.88
    },
    {
      "ticker": "PFIS",
      "name": "PFIS",
      "action": "SELL",
      "signal_date": "2026-07-09",
      "entry_price": 65.25,
      "allocated_usd": 500,
      "shares": 7,
      "actual_position_usd": 456.75,
      "entry_commission": 1.0,
      "take_profit": 55.46,
      "stop_loss": 67.21,
      "max_hold_date": "2026-07-13",
      "daily_prices": {
        "2026-07-10": {
          "open": 64.75,
          "high": 65.61,
          "low": 64.73,
          "close": 65.34,
          "pnl_pct": -0.14
        },
        "2026-07-13": {
          "open": 65.29,
          "high": 65.93,
          "low": 65.04,
          "close": 65.52,
          "pnl_pct": -0.41
        }
      },
      "close_date": "2026-07-13",
      "close_price": 65.52,
      "final_pnl_pct": -0.41,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -3.87
    },
    {
      "ticker": "ITIC",
      "name": "ITIC",
      "action": "SELL",
      "signal_date": "2026-07-13",
      "entry_price": 276.0,
      "allocated_usd": 500,
      "shares": 1,
      "actual_position_usd": 276.0,
      "entry_commission": 1.0,
      "take_profit": 234.6,
      "stop_loss": 284.28,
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
      "realized_pnl_usd": 21.24
    },
    {
      "ticker": "TCBK",
      "name": "TCBK",
      "action": "SELL",
      "signal_date": "2026-07-14",
      "entry_price": 60.07,
      "allocated_usd": 500,
      "shares": 8,
      "actual_position_usd": 480.56,
      "entry_commission": 1.0,
      "take_profit": 51.06,
      "stop_loss": 61.87,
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
      "realized_pnl_usd": -7.67
    },
    {
      "ticker": "STRS",
      "name": "STRS",
      "action": "SELL",
      "signal_date": "2026-07-14",
      "entry_price": 20.93,
      "allocated_usd": 500,
      "shares": 23,
      "actual_position_usd": 481.39,
      "entry_commission": 1.0,
      "take_profit": 17.79,
      "stop_loss": 21.56,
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
      "realized_pnl_usd": 3.97
    },
    {
      "ticker": "SMPL",
      "name": "SMPL",
      "action": "SELL",
      "signal_date": "2026-07-15",
      "entry_price": 12.35,
      "allocated_usd": 500,
      "shares": 40,
      "actual_position_usd": 494.0,
      "entry_commission": 1.0,
      "take_profit": 10.5,
      "stop_loss": 12.72,
      "max_hold_date": "2026-07-17",
      "daily_prices": {
        "2026-07-16": {
          "open": 12.19,
          "high": 12.37,
          "low": 11.94,
          "close": 12.07,
          "pnl_pct": 2.27
        },
        "2026-07-17": {
          "open": 12.04,
          "high": 12.36,
          "low": 11.03,
          "close": 11.08,
          "pnl_pct": 10.28
        }
      },
      "close_date": "2026-07-17",
      "close_price": 11.08,
      "final_pnl_pct": 10.28,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 48.78
    },
    {
      "ticker": "SRRK",
      "name": "SRRK",
      "action": "SELL",
      "signal_date": "2026-07-01",
      "entry_price": 55.0,
      "allocated_usd": 500,
      "shares": 9,
      "actual_position_usd": 495.0,
      "entry_commission": 1.0,
      "take_profit": 46.75,
      "stop_loss": 56.65,
      "max_hold_date": "2026-07-03",
      "daily_prices": {
        "2026-07-02": {
          "open": 52.8,
          "high": 54.94,
          "low": 51.32,
          "close": 54.88,
          "pnl_pct": 0.22
        },
        "2026-12-22": {
          "close": 44.63,
          "pnl_pct": 18.85
        }
      },
      "gap_checked": true,
      "day1_open": 44.32,
      "day1_gap_pct": -19.42,
      "close_date": "2026-12-22",
      "close_price": 44.63,
      "final_pnl_pct": 18.85,
      "close_reason": "take_profit",
      "realized_pnl_usd": 94.27
    }
  ],
  "_note": "Plan D 模拟盘：TP +15% / SL -3% / 最大2交易日 / 不利跳空>1%过滤 / IBKR佣金$0.005/股min$1",
  "stats": {
    "total_trades": 41,
    "win_trades": 25,
    "win_rate": 61.0,
    "total_realized_pnl_usd": 496.26,
    "open_unrealized_pnl_usd": 0,
    "portfolio_value": 2496.26,
    "skipped_gap": 11,
    "updated_at": "2026-12-23"
  }
};
