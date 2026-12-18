// c-trail 变体:移动止损(初始-4%/棘轮4%/最多10天)+ 跳空过滤 1.5%(信号同 c)
window.PORTFOLIO_CTR = {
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
      "max_hold_date": "2026-06-09",
      "day1_open": null,
      "daily_prices": {},
      "position_usd": 206.37,
      "unrealized_pnl_usd": 0.0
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
      "max_hold_date": "2026-05-29",
      "day1_open": 90.38,
      "daily_prices": {
        "2026-05-28": {
          "open": 90.38,
          "high": 90.8,
          "low": 84.35,
          "close": 87.29,
          "pnl_pct": -0.19
        },
        "2026-05-29": {
          "open": 88.11,
          "high": 89.34,
          "low": 83.23,
          "close": 85.57,
          "pnl_pct": -0.33
        }
      },
      "close_date": "2026-05-29",
      "close_price": 87.17,
      "final_pnl_pct": -0.33,
      "close_reason": "trail_stop",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -0.66,
      "position_usd": 200.0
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
      "max_hold_date": "2026-06-02",
      "day1_open": 18.64,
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
        },
        "2026-06-01": {
          "open": 18.0,
          "high": 18.3,
          "low": 17.72,
          "close": 18.24,
          "pnl_pct": 5.74
        },
        "2026-06-02": {
          "open": 18.37,
          "high": 18.87,
          "low": 18.31,
          "close": 18.72,
          "pnl_pct": 4.96
        }
      },
      "close_date": "2026-06-02",
      "close_price": 18.39,
      "final_pnl_pct": 4.96,
      "close_reason": "trail_stop",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 9.92,
      "position_usd": 200.0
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
      "max_hold_date": "2026-06-01",
      "day1_open": 99.24,
      "daily_prices": {
        "2026-05-29": {
          "open": 99.24,
          "high": 99.86,
          "low": 85.64,
          "close": 92.93,
          "pnl_pct": 8.08
        },
        "2026-06-01": {
          "open": 92.29,
          "high": 93.51,
          "low": 85.21,
          "close": 86.23,
          "pnl_pct": 11.9
        }
      },
      "close_date": "2026-06-01",
      "close_price": 89.07,
      "final_pnl_pct": 11.9,
      "close_reason": "trail_stop",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 23.8,
      "position_usd": 200.0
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
      "max_hold_date": "2026-06-02",
      "day1_open": 90.73,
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
        },
        "2026-06-02": {
          "open": 90.7,
          "high": 90.7,
          "low": 87.02,
          "close": 87.67,
          "pnl_pct": 2.84
        }
      },
      "close_date": "2026-06-02",
      "close_price": 88.42,
      "final_pnl_pct": 2.84,
      "close_reason": "trail_stop",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 5.68,
      "position_usd": 200.0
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
      "max_hold_date": "2026-06-04",
      "day1_open": 63.27,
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
        },
        "2026-06-04": {
          "open": 62.0,
          "high": 63.51,
          "low": 61.06,
          "close": 63.1,
          "pnl_pct": 7.34
        }
      },
      "close_date": "2026-06-04",
      "close_price": 62.78,
      "final_pnl_pct": 7.34,
      "close_reason": "trail_stop",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 14.85,
      "position_usd": 202.31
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
      "max_hold_date": "2026-06-08",
      "day1_open": 103.58,
      "daily_prices": {
        "2026-06-04": {
          "open": 103.58,
          "high": 108.92,
          "low": 102.61,
          "close": 107.05,
          "pnl_pct": 1.21
        },
        "2026-06-05": {
          "open": 103.45,
          "high": 104.3,
          "low": 96.91,
          "close": 97.73,
          "pnl_pct": 9.81
        },
        "2026-06-08": {
          "open": 102.53,
          "high": 103.45,
          "low": 99.58,
          "close": 102.06,
          "pnl_pct": 6.99
        }
      },
      "close_date": "2026-06-08",
      "close_price": 100.79,
      "final_pnl_pct": 6.99,
      "close_reason": "trail_stop",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 14.25,
      "position_usd": 203.87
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
      "max_hold_date": "2026-06-09",
      "day1_open": 317.48,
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
          "pnl_pct": -0.66
        }
      },
      "close_date": "2026-06-09",
      "close_price": 316.39,
      "final_pnl_pct": -0.66,
      "close_reason": "trail_stop",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -1.36,
      "position_usd": 205.36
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
      "max_hold_date": "2026-06-09",
      "day1_open": 47.58,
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
          "pnl_pct": -1.34
        }
      },
      "close_date": "2026-06-09",
      "close_price": 49.0,
      "final_pnl_pct": -1.34,
      "close_reason": "trail_stop",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -2.75,
      "position_usd": 205.36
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
      "max_hold_date": "2026-06-10",
      "day1_open": 17.79,
      "daily_prices": {
        "2026-06-09": {
          "open": 17.79,
          "high": 18.5,
          "low": 16.94,
          "close": 17.5,
          "pnl_pct": 2.4
        },
        "2026-06-10": {
          "open": 17.71,
          "high": 17.86,
          "low": 16.14,
          "close": 16.34,
          "pnl_pct": 1.73
        }
      },
      "close_date": "2026-06-10",
      "close_price": 17.62,
      "final_pnl_pct": 1.73,
      "close_reason": "trail_stop",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 3.58,
      "position_usd": 206.78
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
      "max_hold_date": "2026-06-10",
      "day1_open": 38.98,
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
          "pnl_pct": -2.92
        }
      },
      "close_date": "2026-06-10",
      "close_price": 40.48,
      "final_pnl_pct": -2.92,
      "close_reason": "trail_stop",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -6.04,
      "position_usd": 206.78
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
      "max_hold_date": "2026-06-18",
      "day1_open": 23.42,
      "daily_prices": {
        "2026-06-10": {
          "open": 23.42,
          "high": 23.76,
          "low": 23.02,
          "close": 23.34,
          "pnl_pct": 15.28
        },
        "2026-06-11": {
          "open": 23.34,
          "high": 23.41,
          "low": 22.99,
          "close": 23.41,
          "pnl_pct": 15.03
        },
        "2026-06-12": {
          "open": 23.31,
          "high": 23.49,
          "low": 23.1,
          "close": 23.22,
          "pnl_pct": 15.72
        },
        "2026-06-15": {
          "open": 23.47,
          "high": 23.47,
          "low": 23.01,
          "close": 23.18,
          "pnl_pct": 15.86
        },
        "2026-06-16": {
          "open": 23.25,
          "high": 23.56,
          "low": 22.79,
          "close": 23.03,
          "pnl_pct": 16.41
        },
        "2026-06-17": {
          "open": 23.12,
          "high": 23.35,
          "low": 22.86,
          "close": 23.15,
          "pnl_pct": 15.97
        },
        "2026-06-18": {
          "open": 23.19,
          "high": 23.79,
          "low": 23.19,
          "close": 23.55,
          "pnl_pct": 13.97
        }
      },
      "close_date": "2026-06-18",
      "close_price": 23.7,
      "final_pnl_pct": 13.97,
      "close_reason": "trail_stop",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 28.83,
      "position_usd": 206.37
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
      "max_hold_date": "2026-06-15",
      "day1_open": 14.7,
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
          "pnl_pct": 7.3
        }
      },
      "close_date": "2026-06-15",
      "close_price": 14.09,
      "final_pnl_pct": 7.3,
      "close_reason": "trail_stop",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 15.05,
      "position_usd": 206.13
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
      "max_hold_date": "2026-06-23",
      "day1_open": 9.46,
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
        },
        "2026-06-16": {
          "open": 9.64,
          "high": 9.83,
          "low": 9.56,
          "close": 9.61,
          "pnl_pct": 2.83
        },
        "2026-06-17": {
          "open": 9.63,
          "high": 9.67,
          "low": 9.22,
          "close": 9.27,
          "pnl_pct": 6.27
        },
        "2026-06-18": {
          "open": 9.34,
          "high": 9.44,
          "low": 9.14,
          "close": 9.28,
          "pnl_pct": 6.17
        },
        "2026-06-22": {
          "open": 9.28,
          "high": 9.37,
          "low": 9.12,
          "close": 9.14,
          "pnl_pct": 7.58
        },
        "2026-06-23": {
          "open": 9.16,
          "high": 9.54,
          "low": 9.16,
          "close": 9.41,
          "pnl_pct": 4.15
        }
      },
      "close_date": "2026-06-23",
      "close_price": 9.48,
      "final_pnl_pct": 4.15,
      "close_reason": "trail_stop",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 8.55,
      "position_usd": 206.13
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
      "max_hold_date": "2026-06-25",
      "day1_open": 172.2,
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
        },
        "2026-06-17": {
          "open": 159.64,
          "high": 159.9,
          "low": 144.37,
          "close": 145.59,
          "pnl_pct": 16.13
        },
        "2026-06-18": {
          "open": 146.68,
          "high": 149.24,
          "low": 142.54,
          "close": 144.27,
          "pnl_pct": 16.9
        },
        "2026-06-22": {
          "open": 146.05,
          "high": 147.76,
          "low": 143.87,
          "close": 145.34,
          "pnl_pct": 16.28
        },
        "2026-06-23": {
          "open": 146.2,
          "high": 146.2,
          "low": 143.28,
          "close": 143.48,
          "pnl_pct": 17.35
        },
        "2026-06-24": {
          "open": 143.58,
          "high": 145.96,
          "low": 141.0,
          "close": 144.92,
          "pnl_pct": 16.52
        },
        "2026-06-25": {
          "open": 145.98,
          "high": 153.6,
          "low": 145.66,
          "close": 149.75,
          "pnl_pct": 15.53
        }
      },
      "close_date": "2026-06-25",
      "close_price": 146.64,
      "final_pnl_pct": 15.53,
      "close_reason": "trail_stop",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 32.01,
      "position_usd": 206.13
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
      "max_hold_date": "2026-06-23",
      "day1_open": 9.64,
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
        },
        "2026-06-18": {
          "open": 9.34,
          "high": 9.44,
          "low": 9.14,
          "close": 9.28,
          "pnl_pct": 5.4
        },
        "2026-06-22": {
          "open": 9.28,
          "high": 9.37,
          "low": 9.12,
          "close": 9.14,
          "pnl_pct": 6.83
        },
        "2026-06-23": {
          "open": 9.16,
          "high": 9.54,
          "low": 9.16,
          "close": 9.41,
          "pnl_pct": 3.36
        }
      },
      "close_date": "2026-06-23",
      "close_price": 9.48,
      "final_pnl_pct": 3.36,
      "close_reason": "trail_stop",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 6.98,
      "position_usd": 207.63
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
      "max_hold_date": "2026-06-22",
      "day1_open": 16.25,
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
        },
        "2026-06-22": {
          "open": 16.21,
          "high": 16.4,
          "low": 16.01,
          "close": 16.11,
          "pnl_pct": -0.74
        }
      },
      "close_date": "2026-06-22",
      "close_price": 16.36,
      "final_pnl_pct": -0.74,
      "close_reason": "trail_stop",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -1.54,
      "position_usd": 207.63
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
      "max_hold_date": "2026-06-22",
      "day1_open": 36.29,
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
        },
        "2026-06-22": {
          "open": 36.25,
          "high": 36.85,
          "low": 36.06,
          "close": 36.74,
          "pnl_pct": 0.81
        }
      },
      "close_date": "2026-06-22",
      "close_price": 36.74,
      "final_pnl_pct": 0.81,
      "close_reason": "trail_stop",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 1.68,
      "position_usd": 207.63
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
      "max_hold_date": "2026-06-24",
      "day1_open": 22.75,
      "daily_prices": {
        "2026-06-22": {
          "open": 22.75,
          "high": 22.82,
          "low": 22.28,
          "close": 22.77,
          "pnl_pct": -1.16
        },
        "2026-06-23": {
          "open": 22.67,
          "high": 23.02,
          "low": 22.54,
          "close": 22.88,
          "pnl_pct": -1.64
        },
        "2026-06-24": {
          "open": 22.98,
          "high": 23.77,
          "low": 22.59,
          "close": 23.54,
          "pnl_pct": -2.93
        }
      },
      "close_date": "2026-06-24",
      "close_price": 23.17,
      "final_pnl_pct": -2.93,
      "close_reason": "trail_stop",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -6.17,
      "position_usd": 210.52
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
      "max_hold_date": "2026-06-24",
      "day1_open": 35.38,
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
        },
        "2026-06-24": {
          "open": 36.53,
          "high": 37.33,
          "low": 36.18,
          "close": 37.1,
          "pnl_pct": -1.41
        }
      },
      "close_date": "2026-06-24",
      "close_price": 36.8,
      "final_pnl_pct": -1.41,
      "close_reason": "trail_stop",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -2.97,
      "position_usd": 210.52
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
      "max_hold_date": "2026-06-23",
      "day1_open": 15.75,
      "daily_prices": {
        "2026-06-23": {
          "open": 15.75,
          "high": 17.04,
          "low": 15.6,
          "close": 16.23,
          "pnl_pct": -3.98
        }
      },
      "close_date": "2026-06-23",
      "close_price": 16.72,
      "final_pnl_pct": -3.98,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -8.38,
      "position_usd": 210.53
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
      "max_hold_date": "2026-06-24",
      "day1_open": 35.86,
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
          "pnl_pct": -2.76
        }
      },
      "close_date": "2026-06-24",
      "close_price": 37.29,
      "final_pnl_pct": -2.76,
      "close_reason": "trail_stop",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -5.81,
      "position_usd": 210.53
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
      "max_hold_date": "2026-06-25",
      "day1_open": 90.28,
      "daily_prices": {
        "2026-06-23": {
          "open": 90.28,
          "high": 94.18,
          "low": 89.83,
          "close": 91.96,
          "pnl_pct": 33.85
        },
        "2026-06-24": {
          "open": 92.0,
          "high": 93.26,
          "low": 89.16,
          "close": 90.75,
          "pnl_pct": 34.72
        },
        "2026-06-25": {
          "open": 92.04,
          "high": 92.79,
          "low": 90.41,
          "close": 91.52,
          "pnl_pct": 33.29
        }
      },
      "close_date": "2026-06-25",
      "close_price": 92.73,
      "final_pnl_pct": 33.29,
      "close_reason": "trail_stop",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 70.09,
      "position_usd": 210.53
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
      "max_hold_date": "2026-06-30",
      "day1_open": 17.22,
      "daily_prices": {
        "2026-06-24": {
          "open": 17.22,
          "high": 17.46,
          "low": 16.68,
          "close": 16.91,
          "pnl_pct": 0.53
        },
        "2026-06-25": {
          "open": 17.04,
          "high": 17.3,
          "low": 16.76,
          "close": 17.01,
          "pnl_pct": -0.06
        },
        "2026-06-26": {
          "open": 16.83,
          "high": 17.27,
          "low": 16.66,
          "close": 16.96,
          "pnl_pct": 0.24
        },
        "2026-06-29": {
          "open": 15.67,
          "high": 17.22,
          "low": 14.96,
          "close": 16.89,
          "pnl_pct": 0.65
        },
        "2026-06-30": {
          "open": 16.78,
          "high": 17.82,
          "low": 16.71,
          "close": 17.68,
          "pnl_pct": 8.47
        }
      },
      "close_date": "2026-06-30",
      "close_price": 15.56,
      "final_pnl_pct": 8.47,
      "close_reason": "trail_stop",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 17.89,
      "position_usd": 211.24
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
      "max_hold_date": "2026-06-29",
      "day1_open": 15.77,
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
        },
        "2026-06-29": {
          "open": 15.27,
          "high": 15.29,
          "low": 14.77,
          "close": 15.0,
          "pnl_pct": 9.84
        }
      },
      "close_date": "2026-06-29",
      "close_price": 15.03,
      "final_pnl_pct": 9.84,
      "close_reason": "trail_stop",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 20.64,
      "position_usd": 209.75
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
      "max_hold_date": "2026-07-01",
      "day1_open": 36.16,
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
        },
        "2026-06-29": {
          "open": 36.57,
          "high": 37.3,
          "low": 36.28,
          "close": 36.84,
          "pnl_pct": -0.93
        },
        "2026-06-30": {
          "open": 36.64,
          "high": 37.0,
          "low": 36.16,
          "close": 36.39,
          "pnl_pct": 0.3
        },
        "2026-07-01": {
          "open": 36.17,
          "high": 37.56,
          "low": 36.17,
          "close": 37.24,
          "pnl_pct": -2.88
        }
      },
      "close_date": "2026-07-01",
      "close_price": 37.55,
      "final_pnl_pct": -2.88,
      "close_reason": "trail_stop",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -6.04,
      "position_usd": 209.75
    },
    {
      "ticker": "TRVI",
      "name": "TRVI",
      "action": "SELL",
      "signal_date": "2026-06-26",
      "entry_price": 17.93,
      "allocated_usd": 500,
      "shares": 27,
      "actual_position_usd": 484.11,
      "entry_commission": 1.0,
      "max_hold_date": "2026-06-29",
      "day1_open": 18.15,
      "daily_prices": {
        "2026-06-29": {
          "open": 18.15,
          "high": 18.86,
          "low": 17.79,
          "close": 18.63,
          "pnl_pct": -4.02
        }
      },
      "close_date": "2026-06-29",
      "close_price": 18.65,
      "final_pnl_pct": -4.02,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -8.84,
      "position_usd": 219.96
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
      "max_hold_date": "2026-07-06",
      "day1_open": 52.8,
      "daily_prices": {
        "2026-07-02": {
          "open": 52.8,
          "high": 54.94,
          "low": 51.32,
          "close": 54.88,
          "pnl_pct": 0.22
        },
        "2026-07-06": {
          "open": 54.94,
          "high": 56.03,
          "low": 54.0,
          "close": 55.36,
          "pnl_pct": 2.96
        }
      },
      "close_date": "2026-07-06",
      "close_price": 53.37,
      "final_pnl_pct": 2.96,
      "close_reason": "trail_stop",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 6.58,
      "position_usd": 222.32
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
      "max_hold_date": "2026-07-09",
      "day1_open": 72.21,
      "daily_prices": {
        "2026-07-06": {
          "open": 72.21,
          "high": 75.31,
          "low": 72.05,
          "close": 73.22,
          "pnl_pct": 1.21
        },
        "2026-07-07": {
          "open": 72.7,
          "high": 72.7,
          "low": 69.56,
          "close": 70.16,
          "pnl_pct": 5.34
        },
        "2026-07-08": {
          "open": 69.43,
          "high": 71.58,
          "low": 68.73,
          "close": 71.33,
          "pnl_pct": 3.76
        },
        "2026-07-09": {
          "open": 72.73,
          "high": 74.45,
          "low": 72.05,
          "close": 72.36,
          "pnl_pct": 3.56
        }
      },
      "close_date": "2026-07-09",
      "close_price": 71.48,
      "final_pnl_pct": 3.56,
      "close_reason": "trail_stop",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 7.91,
      "position_usd": 222.32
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
      "max_hold_date": "2026-07-10",
      "day1_open": 28.9,
      "daily_prices": {
        "2026-07-06": {
          "open": 28.9,
          "high": 29.39,
          "low": 28.33,
          "close": 28.54,
          "pnl_pct": 4.36
        },
        "2026-07-07": {
          "open": 28.77,
          "high": 28.93,
          "low": 28.21,
          "close": 28.25,
          "pnl_pct": 5.33
        },
        "2026-07-08": {
          "open": 28.12,
          "high": 28.12,
          "low": 27.25,
          "close": 27.65,
          "pnl_pct": 7.34
        },
        "2026-07-09": {
          "open": 27.64,
          "high": 28.24,
          "low": 27.56,
          "close": 28.09,
          "pnl_pct": 5.86
        },
        "2026-07-10": {
          "open": 28.11,
          "high": 29.09,
          "low": 27.89,
          "close": 28.29,
          "pnl_pct": 5.03
        }
      },
      "close_date": "2026-07-10",
      "close_price": 28.34,
      "final_pnl_pct": 5.03,
      "close_reason": "trail_stop",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 11.18,
      "position_usd": 222.32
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
      "max_hold_date": "2026-07-08",
      "day1_open": 319.94,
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
        },
        "2026-07-08": {
          "open": 321.91,
          "high": 326.63,
          "low": 311.73,
          "close": 314.88,
          "pnl_pct": -1.78
        }
      },
      "close_date": "2026-07-08",
      "close_price": 325.25,
      "final_pnl_pct": -1.78,
      "close_reason": "trail_stop",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -3.96,
      "position_usd": 222.32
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
      "max_hold_date": "2026-07-10",
      "day1_open": 28.9,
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
        },
        "2026-07-08": {
          "open": 28.12,
          "high": 28.12,
          "low": 27.25,
          "close": 27.65,
          "pnl_pct": 5.98
        },
        "2026-07-09": {
          "open": 27.64,
          "high": 28.24,
          "low": 27.56,
          "close": 28.09,
          "pnl_pct": 4.49
        },
        "2026-07-10": {
          "open": 28.11,
          "high": 29.09,
          "low": 27.89,
          "close": 28.29,
          "pnl_pct": 3.64
        }
      },
      "close_date": "2026-07-10",
      "close_price": 28.34,
      "final_pnl_pct": 3.64,
      "close_reason": "trail_stop",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 8.09,
      "position_usd": 222.32
    },
    {
      "ticker": "UTMD",
      "name": "UTMD",
      "action": "SELL",
      "signal_date": "2026-07-03",
      "entry_price": 72.78,
      "allocated_usd": 500,
      "shares": 6,
      "actual_position_usd": 436.68,
      "entry_commission": 1.0,
      "max_hold_date": "2026-07-10",
      "day1_open": 73.75,
      "daily_prices": {
        "2026-07-06": {
          "open": 73.75,
          "high": 73.75,
          "low": 70.88,
          "close": 71.19,
          "pnl_pct": 2.18
        },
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
        },
        "2026-07-09": {
          "open": 65.82,
          "high": 67.79,
          "low": 65.82,
          "close": 67.79,
          "pnl_pct": 6.86
        },
        "2026-07-10": {
          "open": 68.29,
          "high": 69.71,
          "low": 67.28,
          "close": 67.37,
          "pnl_pct": 5.95
        }
      },
      "close_date": "2026-07-10",
      "close_price": 68.45,
      "final_pnl_pct": 5.95,
      "close_reason": "trail_stop",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 13.23,
      "position_usd": 222.32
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
      "max_hold_date": "2026-07-08",
      "day1_open": 317.97,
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
          "pnl_pct": -1.78
        }
      },
      "close_date": "2026-07-08",
      "close_price": 325.25,
      "final_pnl_pct": -1.78,
      "close_reason": "trail_stop",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -3.97,
      "position_usd": 222.98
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
      "max_hold_date": "2026-07-10",
      "day1_open": 28.77,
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
        },
        "2026-07-09": {
          "open": 27.64,
          "high": 28.24,
          "low": 27.56,
          "close": 28.09,
          "pnl_pct": 4.49
        },
        "2026-07-10": {
          "open": 28.11,
          "high": 29.09,
          "low": 27.89,
          "close": 28.29,
          "pnl_pct": 3.64
        }
      },
      "close_date": "2026-07-10",
      "close_price": 28.34,
      "final_pnl_pct": 3.64,
      "close_reason": "trail_stop",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 8.12,
      "position_usd": 222.98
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
      "max_hold_date": "2026-07-16",
      "day1_open": 60.1,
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
        },
        "2026-07-14": {
          "open": 59.43,
          "high": 60.46,
          "low": 58.23,
          "close": 58.36,
          "pnl_pct": 3.33
        },
        "2026-07-15": {
          "open": 58.33,
          "high": 58.33,
          "low": 56.13,
          "close": 56.87,
          "pnl_pct": 5.8
        },
        "2026-07-16": {
          "open": 58.1,
          "high": 59.71,
          "low": 57.62,
          "close": 58.47,
          "pnl_pct": 3.3
        }
      },
      "close_date": "2026-07-16",
      "close_price": 58.38,
      "final_pnl_pct": 3.3,
      "close_reason": "trail_stop",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 7.36,
      "position_usd": 222.98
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
      "max_hold_date": "2026-07-16",
      "day1_open": 64.75,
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
        },
        "2026-07-14": {
          "open": 65.57,
          "high": 66.41,
          "low": 64.89,
          "close": 65.49,
          "pnl_pct": -0.37
        },
        "2026-07-15": {
          "open": 66.2,
          "high": 66.71,
          "low": 65.1,
          "close": 66.54,
          "pnl_pct": -1.98
        },
        "2026-07-16": {
          "open": 66.88,
          "high": 69.29,
          "low": 66.88,
          "close": 68.83,
          "pnl_pct": -3.17
        }
      },
      "close_date": "2026-07-16",
      "close_price": 67.32,
      "final_pnl_pct": -3.17,
      "close_reason": "trail_stop",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -7.07,
      "position_usd": 222.98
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
      "max_hold_date": "2026-07-16",
      "day1_open": 257.02,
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
        },
        "2026-07-16": {
          "open": 256.5,
          "high": 262.34,
          "low": 256.5,
          "close": 262.33,
          "pnl_pct": 5.48
        }
      },
      "close_date": "2026-07-16",
      "close_price": 260.88,
      "final_pnl_pct": 5.48,
      "close_reason": "trail_stop",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 12.44,
      "position_usd": 227.04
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
      "max_hold_date": "2026-07-16",
      "day1_open": 58.62,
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
          "pnl_pct": -0.05
        }
      },
      "close_date": "2026-07-16",
      "close_price": 60.1,
      "final_pnl_pct": -0.05,
      "close_reason": "trail_stop",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -0.11,
      "position_usd": 227.04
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
      "max_hold_date": "2026-07-16",
      "day1_open": 20.66,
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
          "pnl_pct": -0.14
        }
      },
      "close_date": "2026-07-16",
      "close_price": 20.96,
      "final_pnl_pct": -0.14,
      "close_reason": "trail_stop",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -0.32,
      "position_usd": 227.04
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
      "max_hold_date": "2026-07-22",
      "day1_open": 12.19,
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
        },
        "2026-07-20": {
          "open": 11.02,
          "high": 11.29,
          "low": 10.74,
          "close": 10.92,
          "pnl_pct": 11.58
        },
        "2026-07-21": {
          "open": 10.71,
          "high": 11.12,
          "low": 10.71,
          "close": 11.04,
          "pnl_pct": 10.61
        },
        "2026-07-22": {
          "open": 11.2,
          "high": 11.22,
          "low": 10.48,
          "close": 10.53,
          "pnl_pct": 9.8
        }
      },
      "close_date": "2026-07-22",
      "close_price": 11.14,
      "final_pnl_pct": 9.8,
      "close_reason": "trail_stop",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 22.25,
      "position_usd": 227.04
    }
  ],
  "_note": "c-trail 变体:移动止损(初始-4%/棘轮4%/最多10天)+ 跳空过滤 1.5%(信号同 c)",
  "stats": {
    "total_trades": 40,
    "win_trades": 24,
    "win_rate": 60.0,
    "total_realized_pnl_usd": 304.99,
    "open_unrealized_pnl_usd": 0.0,
    "portfolio_value": 2304.99,
    "total_commission_usd": 80.0,
    "skipped_gap": 12,
    "skipped_zero_shares": 1,
    "updated_at": "2026-12-18"
  }
};
