// Plan H-广池 模拟盘持仓 — 晨报中大盘精选 + H出场规则
window.PORTFOLIO_MN = {
  "capital_usd": 2000,
  "open_positions": [
    {
      "ticker": "NVMI",
      "name": "Nivida Materials Inc",
      "action": "BUY",
      "signal_date": "2026-05-21",
      "entry_price": 496.5,
      "allocated_usd": 500,
      "shares": 1.007,
      "actual_position_usd": 499.98,
      "entry_commission": 1.0,
      "take_profit": 570.97,
      "stop_loss": 486.57,
      "max_hold_date": "2026-05-25",
      "daily_prices": {
        "2026-05-22": {
          "open": 500.83,
          "high": 505.83,
          "low": 492.96,
          "close": 503.49,
          "pnl_pct": 1.41
        }
      },
      "position_usd": 200.91,
      "unrealized_pnl_usd": 2.83
    },
    {
      "ticker": "SMCI",
      "name": "Super Micro Computer",
      "action": "BUY",
      "signal_date": "2026-05-21",
      "entry_price": 33.46,
      "allocated_usd": 500,
      "shares": 14.9432,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 38.48,
      "stop_loss": 32.79,
      "max_hold_date": "2026-05-25",
      "daily_prices": {
        "2026-05-22": {
          "open": 33.8,
          "high": 35.94,
          "low": 33.68,
          "close": 35.58,
          "pnl_pct": 6.34
        }
      },
      "position_usd": 200.91,
      "unrealized_pnl_usd": 12.74
    },
    {
      "ticker": "NEE",
      "name": "NextEra Energy",
      "action": "BUY",
      "signal_date": "2026-05-21",
      "entry_price": 87.73,
      "allocated_usd": 500,
      "shares": 5.6993,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 100.89,
      "stop_loss": 85.98,
      "max_hold_date": "2026-05-25",
      "daily_prices": {
        "2026-05-22": {
          "open": 87.75,
          "high": 87.88,
          "low": 86.03,
          "close": 86.61,
          "pnl_pct": -1.28
        }
      },
      "position_usd": 200.91,
      "unrealized_pnl_usd": -2.57
    },
    {
      "ticker": "RARE",
      "name": "Ultragenyx Pharmaceutical",
      "action": "BUY",
      "signal_date": "2026-05-21",
      "entry_price": 23.71,
      "allocated_usd": 500,
      "shares": 21.0881,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 27.27,
      "stop_loss": 23.24,
      "max_hold_date": "2026-05-25",
      "daily_prices": {
        "2026-05-22": {
          "open": 23.68,
          "high": 24.12,
          "low": 23.25,
          "close": 23.39,
          "pnl_pct": -1.35
        }
      },
      "position_usd": 200.91,
      "unrealized_pnl_usd": -2.71
    },
    {
      "ticker": "UPBD",
      "name": "Upland Software",
      "action": "BUY",
      "signal_date": "2026-05-21",
      "entry_price": 16.69,
      "allocated_usd": 500,
      "shares": 29.9581,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 19.19,
      "stop_loss": 16.36,
      "max_hold_date": "2026-05-25",
      "daily_prices": {
        "2026-05-22": {
          "open": 16.72,
          "high": 16.99,
          "low": 16.63,
          "close": 16.82,
          "pnl_pct": 0.78
        }
      },
      "position_usd": 200.91,
      "unrealized_pnl_usd": 1.57
    },
    {
      "ticker": "QCOM",
      "name": "Qualcomm Inc.",
      "action": "BUY",
      "signal_date": "2026-06-17",
      "entry_price": 210.65,
      "allocated_usd": 500,
      "shares": 2.3736,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 242.25,
      "stop_loss": 206.44,
      "max_hold_date": "2026-06-19",
      "daily_prices": {
        "2026-06-18": {
          "open": 218.3,
          "high": 226.92,
          "low": 212.39,
          "close": 223.64,
          "pnl_pct": 6.17
        }
      },
      "position_usd": 205.88,
      "unrealized_pnl_usd": 12.7
    },
    {
      "ticker": "SMTC",
      "name": "Semtech",
      "action": "BUY",
      "signal_date": "2026-09-03",
      "entry_price": 135.4,
      "allocated_usd": 500,
      "shares": 3.6928,
      "actual_position_usd": 500.01,
      "entry_commission": 1.0,
      "take_profit": 155.71,
      "stop_loss": 132.69,
      "max_hold_date": "2026-09-07",
      "daily_prices": {
        "2026-09-04": {
          "open": 138.71,
          "high": 148.03,
          "low": 136.24,
          "close": 147.89,
          "pnl_pct": 9.22
        }
      },
      "position_usd": 198.62,
      "unrealized_pnl_usd": 18.31
    },
    {
      "ticker": "ANDE",
      "name": "安德森斯",
      "action": "BUY",
      "signal_date": "2026-09-03",
      "entry_price": 69.28,
      "allocated_usd": 500,
      "shares": 7.2171,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 79.67,
      "stop_loss": 67.89,
      "max_hold_date": "2026-09-07",
      "daily_prices": {
        "2026-09-04": {
          "open": 68.65,
          "high": 70.25,
          "low": 68.45,
          "close": 69.1,
          "pnl_pct": -0.26
        }
      },
      "position_usd": 198.62,
      "unrealized_pnl_usd": -0.52
    },
    {
      "ticker": "MVBF",
      "name": "MVB金融",
      "action": "BUY",
      "signal_date": "2026-09-03",
      "entry_price": 30.68,
      "allocated_usd": 500,
      "shares": 16.2973,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 35.28,
      "stop_loss": 30.07,
      "max_hold_date": "2026-09-07",
      "daily_prices": {
        "2026-09-04": {
          "open": 30.65,
          "high": 31.15,
          "low": 30.45,
          "close": 31.0,
          "pnl_pct": 1.04
        }
      },
      "position_usd": 179.89,
      "unrealized_pnl_usd": 1.87
    }
  ],
  "closed_positions": [
    {
      "ticker": "XLE",
      "name": "能源精选ETF",
      "action": "BUY",
      "signal_date": "2026-05-19",
      "entry_price": 60.09,
      "allocated_usd": 500,
      "shares": 8.3209,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 69.1,
      "stop_loss": 58.89,
      "max_hold_date": "2026-05-21",
      "daily_prices": {
        "2026-05-20": {
          "open": 59.62,
          "high": 60.49,
          "low": 58.51,
          "close": 58.63,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-05-20",
      "close_price": 58.89,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.0,
      "position_usd": 200.0
    },
    {
      "ticker": "NVDA",
      "name": "英伟达",
      "action": "BUY",
      "signal_date": "2026-05-19",
      "entry_price": 219.76,
      "allocated_usd": 500,
      "shares": 2.2752,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 252.72,
      "stop_loss": 215.36,
      "max_hold_date": "2026-05-21",
      "daily_prices": {
        "2026-05-20": {
          "open": 222.32,
          "high": 225.25,
          "low": 219.65,
          "close": 222.6,
          "pnl_pct": 1.29
        },
        "2026-05-21": {
          "open": 221.43,
          "high": 226.52,
          "low": 217.09,
          "close": 218.66,
          "pnl_pct": -0.5
        }
      },
      "close_date": "2026-05-21",
      "close_price": 218.66,
      "final_pnl_pct": -0.5,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -1.0,
      "position_usd": 200.0
    },
    {
      "ticker": "URA",
      "name": "全球核能ETF",
      "action": "BUY",
      "signal_date": "2026-05-19",
      "entry_price": 47.2,
      "allocated_usd": 500,
      "shares": 10.5932,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 54.28,
      "stop_loss": 46.26,
      "max_hold_date": "2026-05-21",
      "daily_prices": {
        "2026-05-20": {
          "open": 47.53,
          "high": 48.48,
          "low": 47.01,
          "close": 48.04,
          "pnl_pct": 1.78
        },
        "2026-05-21": {
          "open": 47.94,
          "high": 49.43,
          "low": 47.68,
          "close": 48.86,
          "pnl_pct": 3.52
        }
      },
      "close_date": "2026-05-21",
      "close_price": 48.86,
      "final_pnl_pct": 3.52,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 7.04,
      "position_usd": 200.0
    },
    {
      "ticker": "AMZN",
      "name": "亚马逊",
      "action": "BUY",
      "signal_date": "2026-05-19",
      "entry_price": 259.34,
      "allocated_usd": 500,
      "shares": 1.928,
      "actual_position_usd": 500.01,
      "entry_commission": 1.0,
      "take_profit": 298.24,
      "stop_loss": 254.15,
      "max_hold_date": "2026-05-21",
      "daily_prices": {
        "2026-05-20": {
          "open": 260.05,
          "high": 265.58,
          "low": 259.53,
          "close": 265.01,
          "pnl_pct": 2.19
        },
        "2026-05-21": {
          "open": 263.5,
          "high": 269.49,
          "low": 261.37,
          "close": 268.46,
          "pnl_pct": 3.52
        }
      },
      "close_date": "2026-05-21",
      "close_price": 268.46,
      "final_pnl_pct": 3.52,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 7.04,
      "position_usd": 200.0
    },
    {
      "ticker": "XBIO",
      "name": "Xenon Biopharmaceuticals",
      "action": "BUY",
      "signal_date": "2026-05-21",
      "entry_price": 2.94,
      "allocated_usd": 500,
      "shares": 170.068,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 3.38,
      "stop_loss": 2.88,
      "max_hold_date": "2026-05-25",
      "daily_prices": {
        "2026-05-22": {
          "open": 2.94,
          "high": 3.03,
          "low": 2.8,
          "close": 3.03,
          "pnl_pct": -2.04
        }
      },
      "close_date": "2026-05-22",
      "close_price": 2.88,
      "final_pnl_pct": -2.04,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.1,
      "position_usd": 200.91
    },
    {
      "ticker": "GRC",
      "name": "Gorman-Rupp Co.",
      "action": "BUY",
      "signal_date": "2026-05-27",
      "entry_price": 75.28,
      "allocated_usd": 500,
      "shares": 6.6419,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 86.57,
      "stop_loss": 73.77,
      "max_hold_date": "2026-05-29",
      "daily_prices": {
        "2026-05-28": {
          "open": 74.8,
          "high": 74.81,
          "low": 73.41,
          "close": 74.46,
          "pnl_pct": -2.01
        }
      },
      "close_date": "2026-05-28",
      "close_price": 73.77,
      "final_pnl_pct": -2.01,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.03,
      "position_usd": 200.5
    },
    {
      "ticker": "WTTR",
      "name": "Select Water Solutions Inc.",
      "action": "BUY",
      "signal_date": "2026-05-27",
      "entry_price": 18.52,
      "allocated_usd": 500,
      "shares": 26.9978,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 21.3,
      "stop_loss": 18.15,
      "max_hold_date": "2026-05-29",
      "daily_prices": {
        "2026-05-28": {
          "open": 18.64,
          "high": 18.73,
          "low": 17.94,
          "close": 18.0,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-05-28",
      "close_price": 18.15,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.01,
      "position_usd": 200.5
    },
    {
      "ticker": "CRSP",
      "name": "CRISPR Therapeutics AG",
      "action": "BUY",
      "signal_date": "2026-05-27",
      "entry_price": 53.53,
      "allocated_usd": 500,
      "shares": 9.3406,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 61.56,
      "stop_loss": 52.46,
      "max_hold_date": "2026-05-29",
      "daily_prices": {
        "2026-05-28": {
          "open": 53.04,
          "high": 57.24,
          "low": 52.38,
          "close": 56.38,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-05-28",
      "close_price": 52.46,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.01,
      "position_usd": 200.5
    },
    {
      "ticker": "PSTL",
      "name": "Postal Realty Trust Inc.",
      "action": "BUY",
      "signal_date": "2026-05-27",
      "entry_price": 23.7,
      "allocated_usd": 500,
      "shares": 21.097,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 27.25,
      "stop_loss": 23.23,
      "max_hold_date": "2026-05-29",
      "daily_prices": {
        "2026-05-28": {
          "open": 23.66,
          "high": 23.69,
          "low": 22.91,
          "close": 22.96,
          "pnl_pct": -1.98
        }
      },
      "close_date": "2026-05-28",
      "close_price": 23.23,
      "final_pnl_pct": -1.98,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -3.97,
      "position_usd": 200.5
    },
    {
      "ticker": "MXL",
      "name": "MaxLinear Inc.",
      "action": "BUY",
      "signal_date": "2026-05-28",
      "entry_price": 97.76,
      "allocated_usd": 500,
      "shares": 5.1146,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 112.42,
      "stop_loss": 95.8,
      "max_hold_date": "2026-06-01",
      "daily_prices": {
        "2026-05-29": {
          "open": 99.24,
          "high": 99.86,
          "low": 85.64,
          "close": 92.93,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-05-29",
      "close_price": 95.8,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -3.98,
      "position_usd": 198.9
    },
    {
      "ticker": "SANM",
      "name": "SANMINA",
      "action": "BUY",
      "signal_date": "2026-05-28",
      "entry_price": 263.23,
      "allocated_usd": 500,
      "shares": 1.8995,
      "actual_position_usd": 500.01,
      "entry_commission": 1.0,
      "take_profit": 302.71,
      "stop_loss": 257.97,
      "max_hold_date": "2026-06-01",
      "daily_prices": {
        "2026-05-29": {
          "open": 265.3,
          "high": 268.8,
          "low": 256.07,
          "close": 259.73,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-05-29",
      "close_price": 257.97,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -3.98,
      "position_usd": 198.9
    },
    {
      "ticker": "ALGT",
      "name": "Allegiant Travel Company",
      "action": "BUY",
      "signal_date": "2026-05-28",
      "entry_price": 90.73,
      "allocated_usd": 500,
      "shares": 5.5109,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 104.34,
      "stop_loss": 88.92,
      "max_hold_date": "2026-06-01",
      "daily_prices": {
        "2026-05-29": {
          "open": 90.73,
          "high": 93.68,
          "low": 89.87,
          "close": 91.61,
          "pnl_pct": 0.97
        },
        "2026-06-01": {
          "open": 88.79,
          "high": 89.99,
          "low": 85.02,
          "close": 89.16,
          "pnl_pct": -1.99
        }
      },
      "close_date": "2026-06-01",
      "close_price": 88.92,
      "final_pnl_pct": -1.99,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -3.96,
      "position_usd": 198.9
    },
    {
      "ticker": "ANGL",
      "name": "AngloGold Ashanti",
      "action": "BUY",
      "signal_date": "2026-05-28",
      "entry_price": 27.82,
      "allocated_usd": 500,
      "shares": 17.9727,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 31.99,
      "stop_loss": 27.26,
      "max_hold_date": "2026-06-01",
      "daily_prices": {
        "2026-05-29": {
          "open": 27.86,
          "high": 27.9,
          "low": 27.84,
          "close": 27.9,
          "pnl_pct": 0.29
        },
        "2026-06-01": {
          "open": 27.86,
          "high": 27.9,
          "low": 27.82,
          "close": 27.89,
          "pnl_pct": 0.25
        }
      },
      "close_date": "2026-06-01",
      "close_price": 27.89,
      "final_pnl_pct": 0.25,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 0.5,
      "position_usd": 198.9
    },
    {
      "ticker": "CRWD",
      "name": "CrowdStrike Holdings",
      "action": "BUY",
      "signal_date": "2026-05-28",
      "entry_price": 167.75,
      "allocated_usd": 500,
      "shares": 2.9806,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 192.91,
      "stop_loss": 164.4,
      "max_hold_date": "2026-06-01",
      "daily_prices": {
        "2026-05-29": {
          "open": 169.36,
          "high": 182.87,
          "low": 168.74,
          "close": 182.75,
          "pnl_pct": 8.94
        },
        "2026-06-01": {
          "open": 183.95,
          "high": 196.41,
          "low": 183.5,
          "close": 195.54,
          "pnl_pct": 15.0
        }
      },
      "close_date": "2026-06-01",
      "close_price": 192.91,
      "final_pnl_pct": 15.0,
      "close_reason": "take_profit",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 28.33,
      "position_usd": 188.84
    },
    {
      "ticker": "CAMT",
      "name": "Camtek Ltd.",
      "action": "BUY",
      "signal_date": "2026-06-01",
      "entry_price": 163.09,
      "allocated_usd": 500,
      "shares": 3.0658,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 187.55,
      "stop_loss": 159.83,
      "max_hold_date": "2026-06-03",
      "daily_prices": {
        "2026-06-02": {
          "open": 180.0,
          "high": 190.45,
          "low": 175.0,
          "close": 187.52,
          "pnl_pct": 15.0
        }
      },
      "close_date": "2026-06-02",
      "close_price": 187.55,
      "final_pnl_pct": 15.0,
      "close_reason": "take_profit",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 30.09,
      "position_usd": 200.59
    },
    {
      "ticker": "OKLO",
      "name": "Oklo Inc.",
      "action": "BUY",
      "signal_date": "2026-06-01",
      "entry_price": 66.89,
      "allocated_usd": 500,
      "shares": 7.475,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 76.92,
      "stop_loss": 65.55,
      "max_hold_date": "2026-06-03",
      "daily_prices": {
        "2026-06-02": {
          "open": 67.1,
          "high": 73.86,
          "low": 65.66,
          "close": 73.47,
          "pnl_pct": 9.84
        },
        "2026-06-03": {
          "open": 70.72,
          "high": 70.85,
          "low": 64.05,
          "close": 65.21,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-06-03",
      "close_price": 65.55,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.01,
      "position_usd": 200.59
    },
    {
      "ticker": "NVDA",
      "name": "NVIDIA Corporation",
      "action": "BUY",
      "signal_date": "2026-06-02",
      "entry_price": 221.96,
      "allocated_usd": 500,
      "shares": 2.2527,
      "actual_position_usd": 500.01,
      "entry_commission": 1.0,
      "take_profit": 255.25,
      "stop_loss": 217.52,
      "max_hold_date": "2026-06-04",
      "daily_prices": {
        "2026-06-03": {
          "open": 220.86,
          "high": 221.96,
          "low": 213.68,
          "close": 213.92,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-06-03",
      "close_price": 217.52,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.07,
      "position_usd": 203.6
    },
    {
      "ticker": "MU",
      "name": "Micron Technology",
      "action": "BUY",
      "signal_date": "2026-06-02",
      "entry_price": 1063.56,
      "allocated_usd": 500,
      "shares": 0.4701,
      "actual_position_usd": 499.98,
      "entry_commission": 1.0,
      "take_profit": 1223.09,
      "stop_loss": 1042.29,
      "max_hold_date": "2026-06-04",
      "daily_prices": {
        "2026-06-03": {
          "open": 1078.46,
          "high": 1088.74,
          "low": 1037.97,
          "close": 1079.02,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-06-03",
      "close_price": 1042.29,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.07,
      "position_usd": 203.6
    },
    {
      "ticker": "DXCM",
      "name": "DexCom Inc.",
      "action": "BUY",
      "signal_date": "2026-06-02",
      "entry_price": 73.45,
      "allocated_usd": 500,
      "shares": 6.8074,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 84.47,
      "stop_loss": 71.98,
      "max_hold_date": "2026-06-04",
      "daily_prices": {
        "2026-06-03": {
          "open": 73.0,
          "high": 73.25,
          "low": 71.95,
          "close": 72.77,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-06-03",
      "close_price": 71.98,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.07,
      "position_usd": 203.6
    },
    {
      "ticker": "AVGO",
      "name": "Broadcom Inc.",
      "action": "BUY",
      "signal_date": "2026-06-02",
      "entry_price": 479.05,
      "allocated_usd": 500,
      "shares": 1.0437,
      "actual_position_usd": 499.98,
      "entry_commission": 1.0,
      "take_profit": 550.91,
      "stop_loss": 469.47,
      "max_hold_date": "2026-06-04",
      "daily_prices": {
        "2026-06-03": {
          "open": 492.19,
          "high": 492.41,
          "low": 470.17,
          "close": 476.72,
          "pnl_pct": -0.49
        },
        "2026-06-04": {
          "open": 406.85,
          "high": 424.25,
          "low": 400.9,
          "close": 416.72,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-06-04",
      "close_price": 469.47,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.07,
      "position_usd": 203.6
    },
    {
      "ticker": "LQDA",
      "name": "Liquidia Corporation",
      "action": "BUY",
      "signal_date": "2026-06-03",
      "entry_price": 55.69,
      "allocated_usd": 500,
      "shares": 8.9783,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 64.04,
      "stop_loss": 54.58,
      "max_hold_date": "2026-06-05",
      "daily_prices": {
        "2026-06-04": {
          "open": 55.14,
          "high": 66.24,
          "low": 54.5,
          "close": 62.54,
          "pnl_pct": -1.99
        }
      },
      "close_date": "2026-06-04",
      "close_price": 54.58,
      "final_pnl_pct": -1.99,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.02,
      "position_usd": 201.97
    },
    {
      "ticker": "COIN",
      "name": "Coinbase Global Inc.",
      "action": "BUY",
      "signal_date": "2026-06-03",
      "entry_price": 163.22,
      "allocated_usd": 500,
      "shares": 3.0634,
      "actual_position_usd": 500.01,
      "entry_commission": 1.0,
      "take_profit": 187.7,
      "stop_loss": 159.96,
      "max_hold_date": "2026-06-05",
      "daily_prices": {
        "2026-06-04": {
          "open": 164.19,
          "high": 166.5,
          "low": 161.89,
          "close": 164.13,
          "pnl_pct": 0.56
        },
        "2026-06-05": {
          "open": 158.7,
          "high": 158.7,
          "low": 147.88,
          "close": 152.4,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-06-05",
      "close_price": 159.96,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.04,
      "position_usd": 201.97
    },
    {
      "ticker": "CDNA",
      "name": "Coherent Corp.",
      "action": "BUY",
      "signal_date": "2026-06-03",
      "entry_price": 22.31,
      "allocated_usd": 500,
      "shares": 22.4115,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 25.66,
      "stop_loss": 21.86,
      "max_hold_date": "2026-06-05",
      "daily_prices": {
        "2026-06-04": {
          "open": 22.77,
          "high": 24.02,
          "low": 22.36,
          "close": 23.12,
          "pnl_pct": 3.63
        },
        "2026-06-05": {
          "open": 23.16,
          "high": 23.51,
          "low": 22.03,
          "close": 22.25,
          "pnl_pct": -0.27
        }
      },
      "close_date": "2026-06-05",
      "close_price": 22.25,
      "final_pnl_pct": -0.27,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -0.55,
      "position_usd": 201.97
    },
    {
      "ticker": "OKLO",
      "name": "Oklo Inc.",
      "action": "BUY",
      "signal_date": "2026-06-04",
      "entry_price": 65.39,
      "allocated_usd": 500,
      "shares": 7.6464,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 75.2,
      "stop_loss": 64.08,
      "max_hold_date": "2026-06-08",
      "daily_prices": {
        "2026-06-05": {
          "open": 64.8,
          "high": 64.81,
          "low": 56.62,
          "close": 58.09,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-06-05",
      "close_price": 64.08,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.02,
      "position_usd": 201.16
    },
    {
      "ticker": "ADMA",
      "name": "ADMA Biologics",
      "action": "BUY",
      "signal_date": "2026-06-04",
      "entry_price": 7.98,
      "allocated_usd": 500,
      "shares": 62.6566,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 9.18,
      "stop_loss": 7.82,
      "max_hold_date": "2026-06-08",
      "daily_prices": {
        "2026-06-05": {
          "open": 8.07,
          "high": 8.16,
          "low": 7.89,
          "close": 7.97,
          "pnl_pct": -0.13
        },
        "2026-06-08": {
          "open": 7.88,
          "high": 8.11,
          "low": 7.88,
          "close": 8.06,
          "pnl_pct": 1.0
        }
      },
      "close_date": "2026-06-08",
      "close_price": 8.06,
      "final_pnl_pct": 1.0,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 2.01,
      "position_usd": 201.16
    },
    {
      "ticker": "AXSM",
      "name": "Axsome Therapeutics",
      "action": "BUY",
      "signal_date": "2026-06-04",
      "entry_price": 231.48,
      "allocated_usd": 500,
      "shares": 2.16,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 266.2,
      "stop_loss": 226.85,
      "max_hold_date": "2026-06-08",
      "daily_prices": {
        "2026-06-05": {
          "open": 231.21,
          "high": 242.41,
          "low": 228.24,
          "close": 232.32,
          "pnl_pct": 0.36
        },
        "2026-06-08": {
          "open": 234.0,
          "high": 239.24,
          "low": 233.29,
          "close": 235.14,
          "pnl_pct": 1.58
        }
      },
      "close_date": "2026-06-08",
      "close_price": 235.14,
      "final_pnl_pct": 1.58,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 3.17,
      "position_usd": 200.83
    },
    {
      "ticker": "SMPL",
      "name": "SimplifyMe AI Inc.",
      "action": "BUY",
      "signal_date": "2026-06-05",
      "entry_price": 11.94,
      "allocated_usd": 500,
      "shares": 41.876,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 13.73,
      "stop_loss": 11.7,
      "max_hold_date": "2026-06-09",
      "daily_prices": {
        "2026-06-08": {
          "open": 11.86,
          "high": 12.12,
          "low": 11.7,
          "close": 11.93,
          "pnl_pct": -2.01
        }
      },
      "close_date": "2026-06-08",
      "close_price": 11.7,
      "final_pnl_pct": -2.01,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.03,
      "position_usd": 200.3
    },
    {
      "ticker": "LRCX",
      "name": "Lam Research Corporation",
      "action": "BUY",
      "signal_date": "2026-06-05",
      "entry_price": 302.26,
      "allocated_usd": 500,
      "shares": 1.6542,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 347.6,
      "stop_loss": 296.21,
      "max_hold_date": "2026-06-09",
      "daily_prices": {
        "2026-06-08": {
          "open": 317.48,
          "high": 329.57,
          "low": 313.94,
          "close": 323.36,
          "pnl_pct": 6.98
        },
        "2026-06-09": {
          "open": 334.37,
          "high": 347.92,
          "low": 304.98,
          "close": 326.06,
          "pnl_pct": 15.0
        }
      },
      "close_date": "2026-06-09",
      "close_price": 347.6,
      "final_pnl_pct": 15.0,
      "close_reason": "take_profit",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 30.05,
      "position_usd": 200.3
    },
    {
      "ticker": "FLR",
      "name": "Fluor Corporation",
      "action": "BUY",
      "signal_date": "2026-06-05",
      "entry_price": 47.56,
      "allocated_usd": 500,
      "shares": 10.513,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 54.69,
      "stop_loss": 46.61,
      "max_hold_date": "2026-06-09",
      "daily_prices": {
        "2026-06-08": {
          "open": 47.58,
          "high": 49.68,
          "low": 47.12,
          "close": 49.52,
          "pnl_pct": 4.12
        },
        "2026-06-09": {
          "open": 49.85,
          "high": 51.55,
          "low": 47.54,
          "close": 49.48,
          "pnl_pct": 4.04
        }
      },
      "close_date": "2026-06-09",
      "close_price": 49.48,
      "final_pnl_pct": 4.04,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 7.91,
      "position_usd": 195.9
    },
    {
      "ticker": "AXON",
      "name": "Axon Enterprise",
      "action": "BUY",
      "signal_date": "2026-06-09",
      "entry_price": 452.51,
      "allocated_usd": 500,
      "shares": 1.1049,
      "actual_position_usd": 499.98,
      "entry_commission": 1.0,
      "take_profit": 520.39,
      "stop_loss": 443.46,
      "max_hold_date": "2026-06-11",
      "daily_prices": {
        "2026-06-10": {
          "open": 448.66,
          "high": 462.99,
          "low": 437.98,
          "close": 447.59,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-06-10",
      "close_price": 443.46,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.08,
      "position_usd": 204.22
    },
    {
      "ticker": "DXCM",
      "name": "DexCom Inc",
      "action": "BUY",
      "signal_date": "2026-06-09",
      "entry_price": 78.19,
      "allocated_usd": 500,
      "shares": 6.3947,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 89.92,
      "stop_loss": 76.63,
      "max_hold_date": "2026-06-11",
      "daily_prices": {
        "2026-06-10": {
          "open": 78.82,
          "high": 78.91,
          "low": 74.64,
          "close": 74.77,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-06-10",
      "close_price": 76.63,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.08,
      "position_usd": 204.22
    },
    {
      "ticker": "STWD",
      "name": "Starwood Property Trust",
      "action": "BUY",
      "signal_date": "2026-06-09",
      "entry_price": 15.63,
      "allocated_usd": 500,
      "shares": 31.9898,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 17.97,
      "stop_loss": 15.32,
      "max_hold_date": "2026-06-11",
      "daily_prices": {
        "2026-06-10": {
          "open": 15.67,
          "high": 15.72,
          "low": 15.53,
          "close": 15.53,
          "pnl_pct": -0.64
        },
        "2026-06-11": {
          "open": 15.63,
          "high": 15.68,
          "low": 15.41,
          "close": 15.43,
          "pnl_pct": -1.28
        }
      },
      "close_date": "2026-06-11",
      "close_price": 15.43,
      "final_pnl_pct": -1.28,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -2.61,
      "position_usd": 204.22
    },
    {
      "ticker": "MPWR",
      "name": "Monolithic Power Systems Inc",
      "action": "BUY",
      "signal_date": "2026-06-10",
      "entry_price": 1466.54,
      "allocated_usd": 500,
      "shares": 0.3409,
      "actual_position_usd": 499.94,
      "entry_commission": 1.0,
      "take_profit": 1686.52,
      "stop_loss": 1437.21,
      "max_hold_date": "2026-06-12",
      "daily_prices": {
        "2026-06-11": {
          "open": 1516.71,
          "high": 1586.73,
          "low": 1500.17,
          "close": 1582.53,
          "pnl_pct": 7.91
        },
        "2026-06-12": {
          "open": 1585.18,
          "high": 1591.36,
          "low": 1551.31,
          "close": 1570.36,
          "pnl_pct": 7.08
        }
      },
      "close_date": "2026-06-12",
      "close_price": 1570.36,
      "final_pnl_pct": 7.08,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 14.4,
      "position_usd": 203.4
    },
    {
      "ticker": "ON",
      "name": "ON Semiconductor Corporation",
      "action": "BUY",
      "signal_date": "2026-06-10",
      "entry_price": 110.17,
      "allocated_usd": 500,
      "shares": 4.5384,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 126.7,
      "stop_loss": 107.97,
      "max_hold_date": "2026-06-12",
      "daily_prices": {
        "2026-06-11": {
          "open": 113.66,
          "high": 116.4,
          "low": 110.76,
          "close": 115.96,
          "pnl_pct": 5.26
        },
        "2026-06-12": {
          "open": 115.96,
          "high": 118.59,
          "low": 113.99,
          "close": 116.79,
          "pnl_pct": 6.01
        }
      },
      "close_date": "2026-06-12",
      "close_price": 116.79,
      "final_pnl_pct": 6.01,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 12.22,
      "position_usd": 203.4
    },
    {
      "ticker": "XEL",
      "name": "Xcel Energy Inc",
      "action": "BUY",
      "signal_date": "2026-06-10",
      "entry_price": 76.33,
      "allocated_usd": 500,
      "shares": 6.5505,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 87.78,
      "stop_loss": 74.8,
      "max_hold_date": "2026-06-12",
      "daily_prices": {
        "2026-06-11": {
          "open": 76.78,
          "high": 77.52,
          "low": 76.32,
          "close": 76.49,
          "pnl_pct": 0.21
        },
        "2026-06-12": {
          "open": 76.64,
          "high": 77.49,
          "low": 76.54,
          "close": 77.42,
          "pnl_pct": 1.43
        }
      },
      "close_date": "2026-06-12",
      "close_price": 77.42,
      "final_pnl_pct": 1.43,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 2.91,
      "position_usd": 203.4
    },
    {
      "ticker": "CEG",
      "name": "Constellation Energy Corporation",
      "action": "BUY",
      "signal_date": "2026-06-10",
      "entry_price": 241.56,
      "allocated_usd": 500,
      "shares": 2.0699,
      "actual_position_usd": 500.01,
      "entry_commission": 1.0,
      "take_profit": 277.79,
      "stop_loss": 236.73,
      "max_hold_date": "2026-06-12",
      "daily_prices": {
        "2026-06-11": {
          "open": 244.23,
          "high": 247.55,
          "low": 242.16,
          "close": 245.96,
          "pnl_pct": 1.82
        },
        "2026-06-12": {
          "open": 249.07,
          "high": 254.34,
          "low": 246.89,
          "close": 252.98,
          "pnl_pct": 4.73
        }
      },
      "close_date": "2026-06-12",
      "close_price": 252.98,
      "final_pnl_pct": 4.73,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 9.62,
      "position_usd": 203.4
    },
    {
      "ticker": "FTNT",
      "name": "Fortinet Inc",
      "action": "BUY",
      "signal_date": "2026-06-11",
      "entry_price": 145.06,
      "allocated_usd": 500,
      "shares": 3.4468,
      "actual_position_usd": 499.99,
      "entry_commission": 1.0,
      "take_profit": 166.82,
      "stop_loss": 142.16,
      "max_hold_date": "2026-06-15",
      "daily_prices": {
        "2026-06-12": {
          "open": 143.64,
          "high": 146.38,
          "low": 142.15,
          "close": 146.3,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-06-12",
      "close_price": 142.16,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.06,
      "position_usd": 203.14
    },
    {
      "ticker": "CRWD",
      "name": "CrowdStrike Holdings Inc.",
      "action": "BUY",
      "signal_date": "2026-06-12",
      "entry_price": 170.7,
      "allocated_usd": 500,
      "shares": 2.9291,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 196.3,
      "stop_loss": 167.29,
      "max_hold_date": "2026-06-16",
      "daily_prices": {
        "2026-06-15": {
          "open": 173.17,
          "high": 174.37,
          "low": 167.21,
          "close": 173.23,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-06-15",
      "close_price": 167.29,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.13,
      "position_usd": 206.65
    },
    {
      "ticker": "ODFL",
      "name": "Old Dominion Freight Line Inc.",
      "action": "BUY",
      "signal_date": "2026-06-12",
      "entry_price": 244.98,
      "allocated_usd": 500,
      "shares": 2.041,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 281.73,
      "stop_loss": 240.08,
      "max_hold_date": "2026-06-16",
      "daily_prices": {
        "2026-06-15": {
          "open": 242.62,
          "high": 243.62,
          "low": 234.28,
          "close": 236.68,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-06-15",
      "close_price": 240.08,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.13,
      "position_usd": 206.65
    },
    {
      "ticker": "SMCI",
      "name": "Super Micro Computer Inc.",
      "action": "BUY",
      "signal_date": "2026-06-12",
      "entry_price": 30.46,
      "allocated_usd": 500,
      "shares": 16.415,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 35.03,
      "stop_loss": 29.85,
      "max_hold_date": "2026-06-16",
      "daily_prices": {
        "2026-06-15": {
          "open": 31.73,
          "high": 32.07,
          "low": 30.72,
          "close": 30.85,
          "pnl_pct": 1.28
        },
        "2026-06-16": {
          "open": 30.69,
          "high": 30.75,
          "low": 29.12,
          "close": 29.22,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-06-16",
      "close_price": 29.85,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.13,
      "position_usd": 206.65
    },
    {
      "ticker": "EXPE",
      "name": "Expedia Group Inc.",
      "action": "BUY",
      "signal_date": "2026-06-12",
      "entry_price": 224.12,
      "allocated_usd": 500,
      "shares": 2.2309,
      "actual_position_usd": 499.99,
      "entry_commission": 1.0,
      "take_profit": 257.74,
      "stop_loss": 219.64,
      "max_hold_date": "2026-06-16",
      "daily_prices": {
        "2026-06-15": {
          "open": 229.12,
          "high": 238.67,
          "low": 228.45,
          "close": 236.17,
          "pnl_pct": 5.38
        },
        "2026-06-16": {
          "open": 236.28,
          "high": 245.66,
          "low": 236.28,
          "close": 242.73,
          "pnl_pct": 8.3
        }
      },
      "close_date": "2026-06-16",
      "close_price": 242.73,
      "final_pnl_pct": 8.3,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 17.15,
      "position_usd": 206.65
    },
    {
      "ticker": "DECK",
      "name": "Deckers Outdoor Corporation",
      "action": "BUY",
      "signal_date": "2026-06-12",
      "entry_price": 113.83,
      "allocated_usd": 500,
      "shares": 4.3925,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 130.9,
      "stop_loss": 111.55,
      "max_hold_date": "2026-06-16",
      "daily_prices": {
        "2026-06-15": {
          "open": 115.0,
          "high": 116.06,
          "low": 112.25,
          "close": 112.5,
          "pnl_pct": -1.17
        },
        "2026-06-16": {
          "open": 112.88,
          "high": 114.82,
          "low": 110.1,
          "close": 110.17,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-06-16",
      "close_price": 111.55,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.13,
      "position_usd": 206.65
    },
    {
      "ticker": "DDOG",
      "name": "Datadog",
      "action": "BUY",
      "signal_date": "2026-06-16",
      "entry_price": 231.11,
      "allocated_usd": 500,
      "shares": 2.1635,
      "actual_position_usd": 500.01,
      "entry_commission": 1.0,
      "take_profit": 265.78,
      "stop_loss": 226.49,
      "max_hold_date": "2026-06-18",
      "daily_prices": {
        "2026-06-17": {
          "open": 231.0,
          "high": 236.0,
          "low": 225.83,
          "close": 226.63,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-06-17",
      "close_price": 226.49,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.13,
      "position_usd": 206.71
    },
    {
      "ticker": "FLNC",
      "name": "Fluence Energy",
      "action": "BUY",
      "signal_date": "2026-06-16",
      "entry_price": 23.92,
      "allocated_usd": 500,
      "shares": 20.903,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 27.51,
      "stop_loss": 23.44,
      "max_hold_date": "2026-06-18",
      "daily_prices": {
        "2026-06-17": {
          "open": 23.92,
          "high": 25.67,
          "low": 23.25,
          "close": 23.42,
          "pnl_pct": -2.01
        }
      },
      "close_date": "2026-06-17",
      "close_price": 23.44,
      "final_pnl_pct": -2.01,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.15,
      "position_usd": 206.71
    },
    {
      "ticker": "KLIC",
      "name": "Kulicke & Soffa",
      "action": "BUY",
      "signal_date": "2026-06-16",
      "entry_price": 116.37,
      "allocated_usd": 500,
      "shares": 4.2966,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 133.83,
      "stop_loss": 114.04,
      "max_hold_date": "2026-06-18",
      "daily_prices": {
        "2026-06-17": {
          "open": 119.47,
          "high": 121.57,
          "low": 115.27,
          "close": 115.62,
          "pnl_pct": -0.64
        },
        "2026-06-18": {
          "open": 120.78,
          "high": 124.4,
          "low": 120.44,
          "close": 121.15,
          "pnl_pct": 4.11
        }
      },
      "close_date": "2026-06-18",
      "close_price": 121.15,
      "final_pnl_pct": 4.11,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 8.5,
      "position_usd": 206.71
    },
    {
      "ticker": "OKLO",
      "name": "Oklo Inc.",
      "action": "BUY",
      "signal_date": "2026-06-16",
      "entry_price": 57.45,
      "allocated_usd": 500,
      "shares": 8.7032,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 66.07,
      "stop_loss": 56.3,
      "max_hold_date": "2026-06-18",
      "daily_prices": {
        "2026-06-17": {
          "open": 57.02,
          "high": 61.69,
          "low": 56.83,
          "close": 58.82,
          "pnl_pct": 2.38
        },
        "2026-06-18": {
          "open": 59.83,
          "high": 63.0,
          "low": 58.56,
          "close": 61.17,
          "pnl_pct": 6.48
        }
      },
      "close_date": "2026-06-18",
      "close_price": 61.17,
      "final_pnl_pct": 6.48,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 13.39,
      "position_usd": 206.71
    },
    {
      "ticker": "AXSM",
      "name": "Axsome Therapeutics",
      "action": "BUY",
      "signal_date": "2026-06-16",
      "entry_price": 251.91,
      "allocated_usd": 500,
      "shares": 1.9848,
      "actual_position_usd": 499.99,
      "entry_commission": 1.0,
      "take_profit": 289.7,
      "stop_loss": 246.87,
      "max_hold_date": "2026-06-18",
      "daily_prices": {
        "2026-06-17": {
          "open": 251.13,
          "high": 254.84,
          "low": 248.64,
          "close": 252.16,
          "pnl_pct": 0.1
        },
        "2026-06-18": {
          "open": 255.62,
          "high": 260.19,
          "low": 247.34,
          "close": 250.5,
          "pnl_pct": -0.56
        }
      },
      "close_date": "2026-06-18",
      "close_price": 250.5,
      "final_pnl_pct": -0.56,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -1.16,
      "position_usd": 206.71
    },
    {
      "ticker": "VERU",
      "name": "Verastem Inc.",
      "action": "BUY",
      "signal_date": "2026-06-17",
      "entry_price": 2.99,
      "allocated_usd": 500,
      "shares": 167.2241,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 3.44,
      "stop_loss": 2.93,
      "max_hold_date": "2026-06-19",
      "daily_prices": {
        "2026-06-18": {
          "open": 3.02,
          "high": 3.08,
          "low": 2.82,
          "close": 2.95,
          "pnl_pct": -2.01
        }
      },
      "close_date": "2026-06-18",
      "close_price": 2.93,
      "final_pnl_pct": -2.01,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.14,
      "position_usd": 205.88
    },
    {
      "ticker": "FORM",
      "name": "FormFactor Inc.",
      "action": "BUY",
      "signal_date": "2026-06-18",
      "entry_price": 149.55,
      "allocated_usd": 500,
      "shares": 3.3434,
      "actual_position_usd": 500.01,
      "entry_commission": 1.0,
      "take_profit": 171.98,
      "stop_loss": 146.56,
      "max_hold_date": "2026-06-22",
      "daily_prices": {
        "2026-06-22": {
          "open": 151.31,
          "high": 157.24,
          "low": 148.46,
          "close": 156.66,
          "pnl_pct": 4.75
        }
      },
      "close_date": "2026-06-22",
      "close_price": 156.66,
      "final_pnl_pct": 4.75,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 9.86,
      "position_usd": 207.54
    },
    {
      "ticker": "ACMR",
      "name": "ACM Research Inc.",
      "action": "BUY",
      "signal_date": "2026-06-18",
      "entry_price": 109.87,
      "allocated_usd": 500,
      "shares": 4.5508,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 126.35,
      "stop_loss": 107.67,
      "max_hold_date": "2026-06-22",
      "daily_prices": {
        "2026-06-22": {
          "open": 111.39,
          "high": 111.41,
          "low": 101.72,
          "close": 103.17,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-06-22",
      "close_price": 107.67,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.15,
      "position_usd": 207.54
    },
    {
      "ticker": "ASPI",
      "name": "ASP Isotopes Inc.",
      "action": "BUY",
      "signal_date": "2026-06-18",
      "entry_price": 7.18,
      "allocated_usd": 500,
      "shares": 69.6379,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 8.26,
      "stop_loss": 7.04,
      "max_hold_date": "2026-06-22",
      "daily_prices": {
        "2026-06-22": {
          "open": 7.03,
          "high": 7.43,
          "low": 6.93,
          "close": 7.28,
          "pnl_pct": -1.95
        }
      },
      "close_date": "2026-06-22",
      "close_price": 7.04,
      "final_pnl_pct": -1.95,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.05,
      "position_usd": 207.54
    },
    {
      "ticker": "BHVN",
      "name": "Biohaven Pharmaceutical",
      "action": "BUY",
      "signal_date": "2026-06-18",
      "entry_price": 13.57,
      "allocated_usd": 500,
      "shares": 36.846,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 15.61,
      "stop_loss": 13.3,
      "max_hold_date": "2026-06-22",
      "daily_prices": {
        "2026-06-22": {
          "open": 14.07,
          "high": 15.67,
          "low": 14.07,
          "close": 15.5,
          "pnl_pct": 15.03
        }
      },
      "close_date": "2026-06-22",
      "close_price": 15.61,
      "final_pnl_pct": 15.03,
      "close_reason": "take_profit",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 31.19,
      "position_usd": 207.54
    },
    {
      "ticker": "MPWR",
      "name": "Monolithic Power Systems",
      "action": "BUY",
      "signal_date": "2026-06-23",
      "entry_price": 1417.47,
      "allocated_usd": 500,
      "shares": 0.3527,
      "actual_position_usd": 499.94,
      "entry_commission": 1.0,
      "take_profit": 1630.09,
      "stop_loss": 1389.12,
      "max_hold_date": "2026-06-25",
      "daily_prices": {
        "2026-06-24": {
          "open": 1416.74,
          "high": 1440.57,
          "low": 1386.35,
          "close": 1428.62,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-06-24",
      "close_price": 1389.12,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.22,
      "position_usd": 210.82
    },
    {
      "ticker": "SMCI",
      "name": "Super Micro Computer",
      "action": "BUY",
      "signal_date": "2026-06-23",
      "entry_price": 33.32,
      "allocated_usd": 500,
      "shares": 15.006,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 38.32,
      "stop_loss": 32.65,
      "max_hold_date": "2026-06-25",
      "daily_prices": {
        "2026-06-24": {
          "open": 33.45,
          "high": 33.98,
          "low": 31.39,
          "close": 32.45,
          "pnl_pct": -2.01
        }
      },
      "close_date": "2026-06-24",
      "close_price": 32.65,
      "final_pnl_pct": -2.01,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.24,
      "position_usd": 210.82
    },
    {
      "ticker": "DXCM",
      "name": "DexCom Inc",
      "action": "BUY",
      "signal_date": "2026-06-23",
      "entry_price": 68.92,
      "allocated_usd": 500,
      "shares": 7.2548,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 79.26,
      "stop_loss": 67.54,
      "max_hold_date": "2026-06-25",
      "daily_prices": {
        "2026-06-24": {
          "open": 69.0,
          "high": 71.09,
          "low": 68.92,
          "close": 69.75,
          "pnl_pct": 1.2
        },
        "2026-06-25": {
          "open": 69.88,
          "high": 70.79,
          "low": 68.58,
          "close": 68.65,
          "pnl_pct": -0.39
        }
      },
      "close_date": "2026-06-25",
      "close_price": 68.65,
      "final_pnl_pct": -0.39,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -0.82,
      "position_usd": 210.82
    },
    {
      "ticker": "CRWD",
      "name": "CrowdStrike Holdings",
      "action": "BUY",
      "signal_date": "2026-06-23",
      "entry_price": 170.23,
      "allocated_usd": 500,
      "shares": 2.9372,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 195.76,
      "stop_loss": 166.83,
      "max_hold_date": "2026-06-25",
      "daily_prices": {
        "2026-06-24": {
          "open": 170.12,
          "high": 171.79,
          "low": 167.25,
          "close": 168.26,
          "pnl_pct": -1.16
        },
        "2026-06-25": {
          "open": 170.1,
          "high": 173.18,
          "low": 167.5,
          "close": 169.66,
          "pnl_pct": -0.33
        }
      },
      "close_date": "2026-06-25",
      "close_price": 169.66,
      "final_pnl_pct": -0.33,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -0.7,
      "position_usd": 210.82
    },
    {
      "ticker": "MGNI",
      "name": "Magnite",
      "action": "BUY",
      "signal_date": "2026-06-25",
      "entry_price": 17.32,
      "allocated_usd": 500,
      "shares": 28.8684,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 19.92,
      "stop_loss": 16.97,
      "max_hold_date": "2026-06-29",
      "daily_prices": {
        "2026-06-26": {
          "open": 17.34,
          "high": 18.82,
          "low": 17.34,
          "close": 18.73,
          "pnl_pct": 8.14
        },
        "2026-06-29": {
          "open": 18.73,
          "high": 19.53,
          "low": 18.57,
          "close": 19.1,
          "pnl_pct": 10.28
        }
      },
      "close_date": "2026-06-29",
      "close_price": 19.1,
      "final_pnl_pct": 10.28,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 21.57,
      "position_usd": 209.83
    },
    {
      "ticker": "APPF",
      "name": "AppFolio",
      "action": "BUY",
      "signal_date": "2026-06-25",
      "entry_price": 144.78,
      "allocated_usd": 500,
      "shares": 3.4535,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 166.5,
      "stop_loss": 141.88,
      "max_hold_date": "2026-06-29",
      "daily_prices": {
        "2026-06-26": {
          "open": 144.94,
          "high": 156.16,
          "low": 144.94,
          "close": 155.64,
          "pnl_pct": 7.5
        },
        "2026-06-29": {
          "open": 158.04,
          "high": 159.97,
          "low": 153.53,
          "close": 156.57,
          "pnl_pct": 8.14
        }
      },
      "close_date": "2026-06-29",
      "close_price": 156.57,
      "final_pnl_pct": 8.14,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 17.08,
      "position_usd": 209.83
    },
    {
      "ticker": "AXSM",
      "name": "Axsome Therapeutics",
      "action": "BUY",
      "signal_date": "2026-06-25",
      "entry_price": 237.33,
      "allocated_usd": 500,
      "shares": 2.1068,
      "actual_position_usd": 500.01,
      "entry_commission": 1.0,
      "take_profit": 272.93,
      "stop_loss": 232.58,
      "max_hold_date": "2026-06-29",
      "daily_prices": {
        "2026-06-26": {
          "open": 239.88,
          "high": 247.5,
          "low": 238.25,
          "close": 241.67,
          "pnl_pct": 1.83
        },
        "2026-06-29": {
          "open": 244.08,
          "high": 248.15,
          "low": 236.47,
          "close": 241.12,
          "pnl_pct": 1.6
        }
      },
      "close_date": "2026-06-29",
      "close_price": 241.12,
      "final_pnl_pct": 1.6,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 3.36,
      "position_usd": 209.83
    },
    {
      "ticker": "MDLZ",
      "name": "Mondelez International",
      "action": "BUY",
      "signal_date": "2026-06-25",
      "entry_price": 59.66,
      "allocated_usd": 500,
      "shares": 8.3808,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 68.61,
      "stop_loss": 58.47,
      "max_hold_date": "2026-06-29",
      "daily_prices": {
        "2026-06-26": {
          "open": 60.31,
          "high": 60.42,
          "low": 58.91,
          "close": 59.26,
          "pnl_pct": -0.67
        },
        "2026-06-29": {
          "open": 59.23,
          "high": 59.7,
          "low": 57.88,
          "close": 58.64,
          "pnl_pct": -1.99
        }
      },
      "close_date": "2026-06-29",
      "close_price": 58.47,
      "final_pnl_pct": -1.99,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.18,
      "position_usd": 209.83
    },
    {
      "ticker": "SIMO",
      "name": "Silicon Motion Technology Corp.",
      "action": "BUY",
      "signal_date": "2026-07-01",
      "entry_price": 315.34,
      "allocated_usd": 500,
      "shares": 1.5856,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 362.64,
      "stop_loss": 309.03,
      "max_hold_date": "2026-07-03",
      "daily_prices": {
        "2026-07-02": {
          "open": 316.87,
          "high": 321.55,
          "low": 284.61,
          "close": 299.16,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-07-02",
      "close_price": 309.03,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.27,
      "position_usd": 213.61
    },
    {
      "ticker": "SMR",
      "name": "NuScale Power Corporation",
      "action": "BUY",
      "signal_date": "2026-07-01",
      "entry_price": 10.15,
      "allocated_usd": 500,
      "shares": 49.2611,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 11.67,
      "stop_loss": 9.95,
      "max_hold_date": "2026-07-03",
      "daily_prices": {
        "2026-07-02": {
          "open": 10.2,
          "high": 10.87,
          "low": 9.6,
          "close": 9.76,
          "pnl_pct": -1.97
        }
      },
      "close_date": "2026-07-02",
      "close_price": 9.95,
      "final_pnl_pct": -1.97,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.21,
      "position_usd": 213.61
    },
    {
      "ticker": "IOVA",
      "name": "Iovance Biotherapeutics Inc.",
      "action": "BUY",
      "signal_date": "2026-07-01",
      "entry_price": 3.97,
      "allocated_usd": 500,
      "shares": 125.9446,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 4.57,
      "stop_loss": 3.89,
      "max_hold_date": "2026-07-03",
      "daily_prices": {
        "2026-07-02": {
          "open": 4.07,
          "high": 4.32,
          "low": 3.89,
          "close": 4.31,
          "pnl_pct": -2.02
        }
      },
      "close_date": "2026-07-02",
      "close_price": 3.89,
      "final_pnl_pct": -2.02,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.31,
      "position_usd": 213.61
    },
    {
      "ticker": "CAMT",
      "name": "Camtek Ltd.",
      "action": "BUY",
      "signal_date": "2026-07-01",
      "entry_price": 155.48,
      "allocated_usd": 500,
      "shares": 3.2158,
      "actual_position_usd": 499.99,
      "entry_commission": 1.0,
      "take_profit": 178.8,
      "stop_loss": 152.37,
      "max_hold_date": "2026-07-03",
      "daily_prices": {
        "2026-07-02": {
          "open": 155.48,
          "high": 155.99,
          "low": 137.28,
          "close": 142.5,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-07-02",
      "close_price": 152.37,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.27,
      "position_usd": 213.61
    },
    {
      "ticker": "VEEV",
      "name": "Veeva Systems Inc.",
      "action": "BUY",
      "signal_date": "2026-07-02",
      "entry_price": 192.74,
      "allocated_usd": 500,
      "shares": 2.5942,
      "actual_position_usd": 500.01,
      "entry_commission": 1.0,
      "take_profit": 221.65,
      "stop_loss": 188.89,
      "max_hold_date": "2026-07-06",
      "daily_prices": {
        "2026-07-06": {
          "open": 191.34,
          "high": 193.52,
          "low": 187.75,
          "close": 192.01,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-07-06",
      "close_price": 188.89,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.24,
      "position_usd": 211.9
    },
    {
      "ticker": "DDOG",
      "name": "Datadog Inc.",
      "action": "BUY",
      "signal_date": "2026-07-02",
      "entry_price": 260.36,
      "allocated_usd": 500,
      "shares": 1.9204,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 299.41,
      "stop_loss": 255.15,
      "max_hold_date": "2026-07-06",
      "daily_prices": {
        "2026-07-06": {
          "open": 249.79,
          "high": 262.84,
          "low": 248.01,
          "close": 255.37,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-07-06",
      "close_price": 255.15,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.24,
      "position_usd": 211.9
    },
    {
      "ticker": "CRWD",
      "name": "CrowdStrike Holdings Inc.",
      "action": "BUY",
      "signal_date": "2026-07-02",
      "entry_price": 193.98,
      "allocated_usd": 500,
      "shares": 2.5776,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 223.08,
      "stop_loss": 190.1,
      "max_hold_date": "2026-07-06",
      "daily_prices": {
        "2026-07-06": {
          "open": 189.51,
          "high": 209.5,
          "low": 188.55,
          "close": 199.38,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-07-06",
      "close_price": 190.1,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.24,
      "position_usd": 211.9
    },
    {
      "ticker": "ADBE",
      "name": "Adobe Inc.",
      "action": "BUY",
      "signal_date": "2026-07-02",
      "entry_price": 219.72,
      "allocated_usd": 500,
      "shares": 2.2756,
      "actual_position_usd": 499.99,
      "entry_commission": 1.0,
      "take_profit": 252.68,
      "stop_loss": 215.33,
      "max_hold_date": "2026-07-06",
      "daily_prices": {
        "2026-07-06": {
          "open": 216.1,
          "high": 219.76,
          "low": 212.9,
          "close": 218.07,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-07-06",
      "close_price": 215.33,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.24,
      "position_usd": 211.9
    },
    {
      "ticker": "LGND",
      "name": "Ligand Pharmaceuticals",
      "action": "BUY",
      "signal_date": "2026-07-09",
      "entry_price": 322.61,
      "allocated_usd": 500,
      "shares": 1.5499,
      "actual_position_usd": 500.01,
      "entry_commission": 1.0,
      "take_profit": 371.0,
      "stop_loss": 316.16,
      "max_hold_date": "2026-07-13",
      "daily_prices": {
        "2026-07-10": {
          "open": 322.23,
          "high": 322.81,
          "low": 310.67,
          "close": 316.24,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-07-10",
      "close_price": 316.16,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.2,
      "position_usd": 210.21
    },
    {
      "ticker": "APEI",
      "name": "American Public Education",
      "action": "BUY",
      "signal_date": "2026-07-09",
      "entry_price": 57.83,
      "allocated_usd": 500,
      "shares": 8.646,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 66.5,
      "stop_loss": 56.67,
      "max_hold_date": "2026-07-13",
      "daily_prices": {
        "2026-07-10": {
          "open": 57.89,
          "high": 58.54,
          "low": 56.63,
          "close": 58.27,
          "pnl_pct": -2.01
        }
      },
      "close_date": "2026-07-10",
      "close_price": 56.67,
      "final_pnl_pct": -2.01,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.23,
      "position_usd": 210.21
    },
    {
      "ticker": "ITIC",
      "name": "投资者合众公司",
      "action": "BUY",
      "signal_date": "2026-07-09",
      "entry_price": 251.62,
      "allocated_usd": 500,
      "shares": 1.9871,
      "actual_position_usd": 499.99,
      "entry_commission": 1.0,
      "take_profit": 289.36,
      "stop_loss": 246.59,
      "max_hold_date": "2026-07-13",
      "daily_prices": {
        "2026-07-10": {
          "open": 252.48,
          "high": 256.69,
          "low": 250.74,
          "close": 254.98,
          "pnl_pct": 1.34
        },
        "2026-07-13": {
          "open": 254.98,
          "high": 259.47,
          "low": 248.93,
          "close": 257.93,
          "pnl_pct": 2.51
        }
      },
      "close_date": "2026-07-13",
      "close_price": 257.93,
      "final_pnl_pct": 2.51,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 5.28,
      "position_usd": 210.21
    },
    {
      "ticker": "SKWD",
      "name": "Skyward Specialty Insurance",
      "action": "BUY",
      "signal_date": "2026-07-09",
      "entry_price": 60.1,
      "allocated_usd": 500,
      "shares": 8.3195,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 69.11,
      "stop_loss": 58.9,
      "max_hold_date": "2026-07-13",
      "daily_prices": {
        "2026-07-10": {
          "open": 60.1,
          "high": 61.22,
          "low": 59.14,
          "close": 59.34,
          "pnl_pct": -1.26
        },
        "2026-07-13": {
          "open": 59.97,
          "high": 60.89,
          "low": 58.14,
          "close": 59.76,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-07-13",
      "close_price": 58.9,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.2,
      "position_usd": 210.21
    },
    {
      "ticker": "ITIC",
      "name": "投资者信托保险",
      "action": "BUY",
      "signal_date": "2026-07-10",
      "entry_price": 254.98,
      "allocated_usd": 500,
      "shares": 1.9609,
      "actual_position_usd": 499.99,
      "entry_commission": 1.0,
      "take_profit": 293.23,
      "stop_loss": 249.88,
      "max_hold_date": "2026-07-14",
      "daily_prices": {
        "2026-07-13": {
          "open": 254.98,
          "high": 259.47,
          "low": 248.93,
          "close": 257.93,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-07-13",
      "close_price": 249.88,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.19,
      "position_usd": 209.36
    },
    {
      "ticker": "SKWD",
      "name": "Skyward Specialty Insurance",
      "action": "BUY",
      "signal_date": "2026-07-10",
      "entry_price": 59.34,
      "allocated_usd": 500,
      "shares": 8.426,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 68.24,
      "stop_loss": 58.15,
      "max_hold_date": "2026-07-14",
      "daily_prices": {
        "2026-07-13": {
          "open": 59.97,
          "high": 60.89,
          "low": 58.14,
          "close": 59.76,
          "pnl_pct": -2.01
        }
      },
      "close_date": "2026-07-13",
      "close_price": 58.15,
      "final_pnl_pct": -2.01,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.21,
      "position_usd": 209.36
    },
    {
      "ticker": "YORW",
      "name": "约克水务",
      "action": "BUY",
      "signal_date": "2026-07-14",
      "entry_price": 30.53,
      "allocated_usd": 500,
      "shares": 16.3773,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 35.11,
      "stop_loss": 29.92,
      "max_hold_date": "2026-07-16",
      "daily_prices": {
        "2026-07-15": {
          "open": 30.44,
          "high": 30.67,
          "low": 29.86,
          "close": 29.89,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-07-15",
      "close_price": 29.92,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.17,
      "position_usd": 208.63
    },
    {
      "ticker": "PLMR",
      "name": "帕洛玛控股",
      "action": "BUY",
      "signal_date": "2026-07-14",
      "entry_price": 135.22,
      "allocated_usd": 500,
      "shares": 3.6977,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 155.5,
      "stop_loss": 132.52,
      "max_hold_date": "2026-07-16",
      "daily_prices": {
        "2026-07-15": {
          "open": 136.33,
          "high": 136.33,
          "low": 129.97,
          "close": 130.87,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-07-15",
      "close_price": 132.52,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.17,
      "position_usd": 208.63
    },
    {
      "ticker": "SMPL",
      "name": "简单食品",
      "action": "BUY",
      "signal_date": "2026-07-14",
      "entry_price": 12.35,
      "allocated_usd": 500,
      "shares": 40.4858,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 14.2,
      "stop_loss": 12.1,
      "max_hold_date": "2026-07-16",
      "daily_prices": {
        "2026-07-15": {
          "open": 12.38,
          "high": 12.81,
          "low": 11.86,
          "close": 11.88,
          "pnl_pct": -2.02
        }
      },
      "close_date": "2026-07-15",
      "close_price": 12.1,
      "final_pnl_pct": -2.02,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.21,
      "position_usd": 208.63
    },
    {
      "ticker": "PFIS",
      "name": "人民金融服务",
      "action": "BUY",
      "signal_date": "2026-07-14",
      "entry_price": 65.49,
      "allocated_usd": 500,
      "shares": 7.6348,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 75.31,
      "stop_loss": 64.18,
      "max_hold_date": "2026-07-16",
      "daily_prices": {
        "2026-07-15": {
          "open": 66.2,
          "high": 66.71,
          "low": 65.1,
          "close": 66.54,
          "pnl_pct": 1.6
        },
        "2026-07-16": {
          "open": 66.88,
          "high": 69.29,
          "low": 66.88,
          "close": 68.83,
          "pnl_pct": 5.1
        }
      },
      "close_date": "2026-07-16",
      "close_price": 68.83,
      "final_pnl_pct": 5.1,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 10.64,
      "position_usd": 208.63
    },
    {
      "ticker": "TCBK",
      "name": "Trico银行",
      "action": "BUY",
      "signal_date": "2026-07-15",
      "entry_price": 58.62,
      "allocated_usd": 500,
      "shares": 8.5295,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 67.41,
      "stop_loss": 57.45,
      "max_hold_date": "2026-07-17",
      "daily_prices": {
        "2026-07-16": {
          "open": 58.71,
          "high": 60.87,
          "low": 58.5,
          "close": 60.78,
          "pnl_pct": 3.68
        },
        "2026-07-17": {
          "open": 60.37,
          "high": 60.66,
          "low": 59.43,
          "close": 59.7,
          "pnl_pct": 1.84
        }
      },
      "close_date": "2026-07-17",
      "close_price": 59.7,
      "final_pnl_pct": 1.84,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 3.82,
      "position_usd": 207.38
    },
    {
      "ticker": "PLMR",
      "name": "Palomar控股",
      "action": "BUY",
      "signal_date": "2026-07-15",
      "entry_price": 130.87,
      "allocated_usd": 500,
      "shares": 3.8206,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 150.5,
      "stop_loss": 128.25,
      "max_hold_date": "2026-07-17",
      "daily_prices": {
        "2026-07-16": {
          "open": 130.84,
          "high": 135.3,
          "low": 130.84,
          "close": 133.39,
          "pnl_pct": 1.93
        },
        "2026-07-17": {
          "open": 133.6,
          "high": 137.8,
          "low": 133.41,
          "close": 134.59,
          "pnl_pct": 2.84
        }
      },
      "close_date": "2026-07-17",
      "close_price": 134.59,
      "final_pnl_pct": 2.84,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 5.89,
      "position_usd": 207.38
    },
    {
      "ticker": "PSMT",
      "name": "普尔斯马特",
      "action": "BUY",
      "signal_date": "2026-07-15",
      "entry_price": 187.85,
      "allocated_usd": 500,
      "shares": 2.6617,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 216.03,
      "stop_loss": 184.09,
      "max_hold_date": "2026-07-17",
      "daily_prices": {
        "2026-07-16": {
          "open": 187.68,
          "high": 192.21,
          "low": 185.76,
          "close": 188.32,
          "pnl_pct": 0.25
        },
        "2026-07-17": {
          "open": 188.08,
          "high": 191.19,
          "low": 184.92,
          "close": 185.28,
          "pnl_pct": -1.37
        }
      },
      "close_date": "2026-07-17",
      "close_price": 185.28,
      "final_pnl_pct": -1.37,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -2.84,
      "position_usd": 207.38
    },
    {
      "ticker": "TRVI",
      "name": "Trevi Therapeutics",
      "action": "BUY",
      "signal_date": "2026-07-16",
      "entry_price": 17.36,
      "allocated_usd": 500,
      "shares": 28.8018,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 19.96,
      "stop_loss": 17.01,
      "max_hold_date": "2026-07-20",
      "daily_prices": {
        "2026-07-17": {
          "open": 17.58,
          "high": 20.22,
          "low": 17.23,
          "close": 19.07,
          "pnl_pct": 14.98
        }
      },
      "close_date": "2026-07-17",
      "close_price": 19.96,
      "final_pnl_pct": 14.98,
      "close_reason": "take_profit",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 31.22,
      "position_usd": 208.44
    },
    {
      "ticker": "WDFC",
      "name": "WD-40公司",
      "action": "BUY",
      "signal_date": "2026-07-17",
      "entry_price": 245.53,
      "allocated_usd": 500,
      "shares": 2.0364,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 282.36,
      "stop_loss": 240.62,
      "max_hold_date": "2026-07-21",
      "daily_prices": {
        "2026-07-20": {
          "open": 245.09,
          "high": 246.06,
          "low": 236.87,
          "close": 238.37,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-07-20",
      "close_price": 240.62,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.24,
      "position_usd": 212.25
    },
    {
      "ticker": "SFBC",
      "name": "Sound Financial Bancorp",
      "action": "BUY",
      "signal_date": "2026-07-17",
      "entry_price": 46.45,
      "allocated_usd": 500,
      "shares": 10.7643,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 53.42,
      "stop_loss": 45.52,
      "max_hold_date": "2026-07-21",
      "daily_prices": {
        "2026-07-20": {
          "open": 46.65,
          "high": 46.65,
          "low": 45.0,
          "close": 45.4,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-07-20",
      "close_price": 45.52,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.24,
      "position_usd": 212.25
    },
    {
      "ticker": "UNTY",
      "name": "Unity Bancorp",
      "action": "BUY",
      "signal_date": "2026-07-17",
      "entry_price": 56.91,
      "allocated_usd": 500,
      "shares": 8.7858,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 65.45,
      "stop_loss": 55.77,
      "max_hold_date": "2026-07-21",
      "daily_prices": {
        "2026-07-20": {
          "open": 57.18,
          "high": 57.6,
          "low": 55.76,
          "close": 56.77,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-07-20",
      "close_price": 55.77,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.24,
      "position_usd": 212.25
    },
    {
      "ticker": "CNMD",
      "name": "康美公司",
      "action": "BUY",
      "signal_date": "2026-07-17",
      "entry_price": 43.2,
      "allocated_usd": 500,
      "shares": 11.5741,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 49.68,
      "stop_loss": 42.34,
      "max_hold_date": "2026-07-21",
      "daily_prices": {
        "2026-07-20": {
          "open": 43.42,
          "high": 43.92,
          "low": 42.43,
          "close": 43.45,
          "pnl_pct": 0.58
        },
        "2026-07-21": {
          "open": 42.62,
          "high": 44.07,
          "low": 41.75,
          "close": 41.88,
          "pnl_pct": -1.99
        }
      },
      "close_date": "2026-07-21",
      "close_price": 42.34,
      "final_pnl_pct": -1.99,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.22,
      "position_usd": 212.25
    },
    {
      "ticker": "ACIW",
      "name": "ACI Worldwide",
      "action": "BUY",
      "signal_date": "2026-07-21",
      "entry_price": 56.69,
      "allocated_usd": 500,
      "shares": 8.8199,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 65.19,
      "stop_loss": 55.56,
      "max_hold_date": "2026-07-23",
      "daily_prices": {
        "2026-07-22": {
          "open": 56.36,
          "high": 57.2,
          "low": 54.25,
          "close": 54.71,
          "pnl_pct": -1.99
        }
      },
      "close_date": "2026-07-22",
      "close_price": 55.56,
      "final_pnl_pct": -1.99,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.19,
      "position_usd": 210.55
    },
    {
      "ticker": "FBNC",
      "name": "First Bancorp",
      "action": "BUY",
      "signal_date": "2026-07-21",
      "entry_price": 63.95,
      "allocated_usd": 500,
      "shares": 7.8186,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 73.54,
      "stop_loss": 62.67,
      "max_hold_date": "2026-07-23",
      "daily_prices": {
        "2026-07-22": {
          "open": 64.02,
          "high": 64.05,
          "low": 61.71,
          "close": 62.09,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-07-22",
      "close_price": 62.67,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.21,
      "position_usd": 210.55
    },
    {
      "ticker": "HUBG",
      "name": "Hub Group",
      "action": "BUY",
      "signal_date": "2026-07-21",
      "entry_price": 50.45,
      "allocated_usd": 500,
      "shares": 9.9108,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 58.02,
      "stop_loss": 49.44,
      "max_hold_date": "2026-07-23",
      "daily_prices": {
        "2026-07-22": {
          "open": 50.28,
          "high": 50.52,
          "low": 49.13,
          "close": 50.36,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-07-22",
      "close_price": 49.44,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.21,
      "position_usd": 210.55
    },
    {
      "ticker": "TCBK",
      "name": "TriCo Bancshares",
      "action": "BUY",
      "signal_date": "2026-07-21",
      "entry_price": 59.22,
      "allocated_usd": 500,
      "shares": 8.4431,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 68.1,
      "stop_loss": 58.04,
      "max_hold_date": "2026-07-23",
      "daily_prices": {
        "2026-07-22": {
          "open": 59.02,
          "high": 59.23,
          "low": 58.43,
          "close": 58.68,
          "pnl_pct": -0.91
        },
        "2026-07-23": {
          "open": 58.2,
          "high": 58.48,
          "low": 57.55,
          "close": 58.47,
          "pnl_pct": -1.99
        }
      },
      "close_date": "2026-07-23",
      "close_price": 58.04,
      "final_pnl_pct": -1.99,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.19,
      "position_usd": 210.55
    },
    {
      "ticker": "SNDR",
      "name": "Schneider National",
      "action": "BUY",
      "signal_date": "2026-07-22",
      "entry_price": 38.02,
      "allocated_usd": 500,
      "shares": 13.151,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 43.72,
      "stop_loss": 37.26,
      "max_hold_date": "2026-07-24",
      "daily_prices": {
        "2026-07-23": {
          "open": 38.73,
          "high": 38.98,
          "low": 37.13,
          "close": 37.5,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-07-23",
      "close_price": 37.26,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.19,
      "position_usd": 209.29
    },
    {
      "ticker": "FBNC",
      "name": "First Bancorp",
      "action": "BUY",
      "signal_date": "2026-07-22",
      "entry_price": 62.09,
      "allocated_usd": 500,
      "shares": 8.0528,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 71.4,
      "stop_loss": 60.85,
      "max_hold_date": "2026-07-24",
      "daily_prices": {
        "2026-07-23": {
          "open": 61.52,
          "high": 62.74,
          "low": 59.93,
          "close": 62.74,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-07-23",
      "close_price": 60.85,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.19,
      "position_usd": 209.29
    },
    {
      "ticker": "ACIW",
      "name": "ACI Worldwide",
      "action": "BUY",
      "signal_date": "2026-07-22",
      "entry_price": 54.71,
      "allocated_usd": 500,
      "shares": 9.1391,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 62.92,
      "stop_loss": 53.62,
      "max_hold_date": "2026-07-24",
      "daily_prices": {
        "2026-07-23": {
          "open": 54.64,
          "high": 55.28,
          "low": 53.98,
          "close": 54.53,
          "pnl_pct": -0.33
        },
        "2026-07-24": {
          "open": 55.16,
          "high": 56.76,
          "low": 55.11,
          "close": 56.31,
          "pnl_pct": 2.92
        }
      },
      "close_date": "2026-07-24",
      "close_price": 56.31,
      "final_pnl_pct": 2.92,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 6.11,
      "position_usd": 209.29
    },
    {
      "ticker": "SNDR",
      "name": "施耐德国家",
      "action": "BUY",
      "signal_date": "2026-07-23",
      "entry_price": 37.5,
      "allocated_usd": 500,
      "shares": 13.3333,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 43.12,
      "stop_loss": 36.75,
      "max_hold_date": "2026-07-27",
      "daily_prices": {
        "2026-07-24": {
          "open": 37.38,
          "high": 38.04,
          "low": 36.66,
          "close": 37.36,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-07-24",
      "close_price": 36.75,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.16,
      "position_usd": 208.04
    },
    {
      "ticker": "LCNB",
      "name": "LCNB公司",
      "action": "BUY",
      "signal_date": "2026-07-23",
      "entry_price": 19.1,
      "allocated_usd": 500,
      "shares": 26.178,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 21.96,
      "stop_loss": 18.72,
      "max_hold_date": "2026-07-27",
      "daily_prices": {
        "2026-07-24": {
          "open": 19.16,
          "high": 19.82,
          "low": 18.74,
          "close": 19.54,
          "pnl_pct": 2.3
        },
        "2026-07-27": {
          "open": 19.47,
          "high": 19.99,
          "low": 19.47,
          "close": 19.89,
          "pnl_pct": 4.14
        }
      },
      "close_date": "2026-07-27",
      "close_price": 19.89,
      "final_pnl_pct": 4.14,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 8.61,
      "position_usd": 208.04
    },
    {
      "ticker": "CDNA",
      "name": "卡迪纳健康",
      "action": "BUY",
      "signal_date": "2026-07-23",
      "entry_price": 37.61,
      "allocated_usd": 500,
      "shares": 13.2943,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 43.25,
      "stop_loss": 36.86,
      "max_hold_date": "2026-07-27",
      "daily_prices": {
        "2026-07-24": {
          "open": 37.8,
          "high": 38.48,
          "low": 37.05,
          "close": 37.14,
          "pnl_pct": -1.25
        },
        "2026-07-27": {
          "open": 37.21,
          "high": 37.74,
          "low": 36.25,
          "close": 36.36,
          "pnl_pct": -1.99
        }
      },
      "close_date": "2026-07-27",
      "close_price": 36.86,
      "final_pnl_pct": -1.99,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.14,
      "position_usd": 208.04
    },
    {
      "ticker": "CHEF",
      "name": "CHEF公司",
      "action": "BUY",
      "signal_date": "2026-07-24",
      "entry_price": 94.86,
      "allocated_usd": 500,
      "shares": 5.2709,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 109.09,
      "stop_loss": 92.96,
      "max_hold_date": "2026-07-28",
      "daily_prices": {
        "2026-07-27": {
          "open": 95.42,
          "high": 96.39,
          "low": 90.97,
          "close": 95.68,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-07-27",
      "close_price": 92.96,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.16,
      "position_usd": 208.23
    },
    {
      "ticker": "WERN",
      "name": "WERN公司",
      "action": "BUY",
      "signal_date": "2026-07-24",
      "entry_price": 42.25,
      "allocated_usd": 500,
      "shares": 11.8343,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 48.59,
      "stop_loss": 41.41,
      "max_hold_date": "2026-07-28",
      "daily_prices": {
        "2026-07-27": {
          "open": 42.25,
          "high": 42.46,
          "low": 39.75,
          "close": 40.27,
          "pnl_pct": -1.99
        }
      },
      "close_date": "2026-07-27",
      "close_price": 41.41,
      "final_pnl_pct": -1.99,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.14,
      "position_usd": 208.23
    },
    {
      "ticker": "ECPG",
      "name": "安可资本",
      "action": "BUY",
      "signal_date": "2026-07-28",
      "entry_price": 95.9,
      "allocated_usd": 500,
      "shares": 5.2138,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 110.28,
      "stop_loss": 93.98,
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
      "close_price": 93.98,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.16,
      "position_usd": 207.85
    },
    {
      "ticker": "XNCR",
      "name": "Xencor",
      "action": "BUY",
      "signal_date": "2026-07-28",
      "entry_price": 19.97,
      "allocated_usd": 500,
      "shares": 25.0376,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 22.97,
      "stop_loss": 19.57,
      "max_hold_date": "2026-07-30",
      "daily_prices": {
        "2026-07-29": {
          "open": 19.93,
          "high": 20.12,
          "low": 19.2,
          "close": 19.53,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-07-29",
      "close_price": 19.57,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.16,
      "position_usd": 207.85
    },
    {
      "ticker": "FCFS",
      "name": "FirstCash Holdings",
      "action": "BUY",
      "signal_date": "2026-07-28",
      "entry_price": 205.8,
      "allocated_usd": 500,
      "shares": 2.4295,
      "actual_position_usd": 499.99,
      "entry_commission": 1.0,
      "take_profit": 236.67,
      "stop_loss": 201.68,
      "max_hold_date": "2026-07-30",
      "daily_prices": {
        "2026-07-29": {
          "open": 205.45,
          "high": 206.23,
          "low": 199.63,
          "close": 201.31,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-07-29",
      "close_price": 201.68,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.16,
      "position_usd": 207.85
    },
    {
      "ticker": "WRLD",
      "name": "World Acceptance",
      "action": "BUY",
      "signal_date": "2026-07-28",
      "entry_price": 189.65,
      "allocated_usd": 500,
      "shares": 2.6364,
      "actual_position_usd": 499.99,
      "entry_commission": 1.0,
      "take_profit": 218.1,
      "stop_loss": 185.86,
      "max_hold_date": "2026-07-30",
      "daily_prices": {
        "2026-07-29": {
          "open": 188.21,
          "high": 193.39,
          "low": 184.32,
          "close": 185.56,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-07-29",
      "close_price": 185.86,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.16,
      "position_usd": 207.85
    },
    {
      "ticker": "UTMD",
      "name": "犹他医疗产品",
      "action": "BUY",
      "signal_date": "2026-07-29",
      "entry_price": 70.32,
      "allocated_usd": 500,
      "shares": 7.1104,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 80.87,
      "stop_loss": 68.91,
      "max_hold_date": "2026-07-31",
      "daily_prices": {
        "2026-07-30": {
          "open": 70.68,
          "high": 71.41,
          "low": 68.83,
          "close": 68.97,
          "pnl_pct": -2.01
        }
      },
      "close_date": "2026-07-30",
      "close_price": 68.91,
      "final_pnl_pct": -2.01,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.14,
      "position_usd": 206.18
    },
    {
      "ticker": "SLGN",
      "name": "西拉格包装",
      "action": "BUY",
      "signal_date": "2026-07-29",
      "entry_price": 42.22,
      "allocated_usd": 500,
      "shares": 11.8427,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 48.55,
      "stop_loss": 41.38,
      "max_hold_date": "2026-07-31",
      "daily_prices": {
        "2026-07-30": {
          "open": 42.22,
          "high": 42.56,
          "low": 40.24,
          "close": 40.65,
          "pnl_pct": -1.99
        }
      },
      "close_date": "2026-07-30",
      "close_price": 41.38,
      "final_pnl_pct": -1.99,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.1,
      "position_usd": 206.18
    },
    {
      "ticker": "FCFS",
      "name": "第一现金金融服务",
      "action": "BUY",
      "signal_date": "2026-07-29",
      "entry_price": 201.31,
      "allocated_usd": 500,
      "shares": 2.4837,
      "actual_position_usd": 499.99,
      "entry_commission": 1.0,
      "take_profit": 231.51,
      "stop_loss": 197.28,
      "max_hold_date": "2026-07-31",
      "daily_prices": {
        "2026-07-30": {
          "open": 203.45,
          "high": 204.06,
          "low": 197.06,
          "close": 201.03,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-07-30",
      "close_price": 197.28,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.12,
      "position_usd": 206.18
    },
    {
      "ticker": "WRLD",
      "name": "世界验收公司",
      "action": "BUY",
      "signal_date": "2026-07-29",
      "entry_price": 185.56,
      "allocated_usd": 500,
      "shares": 2.6945,
      "actual_position_usd": 499.99,
      "entry_commission": 1.0,
      "take_profit": 213.39,
      "stop_loss": 181.85,
      "max_hold_date": "2026-07-31",
      "daily_prices": {
        "2026-07-30": {
          "open": 187.42,
          "high": 189.1,
          "low": 180.68,
          "close": 181.1,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-07-30",
      "close_price": 181.85,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.12,
      "position_usd": 206.18
    },
    {
      "ticker": "UTMD",
      "name": "犹他医疗产品",
      "action": "BUY",
      "signal_date": "2026-07-30",
      "entry_price": 68.97,
      "allocated_usd": 500,
      "shares": 7.2495,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 79.32,
      "stop_loss": 67.59,
      "max_hold_date": "2026-08-03",
      "daily_prices": {
        "2026-07-31": {
          "open": 69.41,
          "high": 70.15,
          "low": 68.81,
          "close": 69.91,
          "pnl_pct": 1.36
        },
        "2026-08-03": {
          "open": 71.38,
          "high": 74.36,
          "low": 70.41,
          "close": 72.12,
          "pnl_pct": 4.57
        }
      },
      "close_date": "2026-08-03",
      "close_price": 72.12,
      "final_pnl_pct": 4.57,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 9.35,
      "position_usd": 204.54
    },
    {
      "ticker": "IMMR",
      "name": "Immersion公司",
      "action": "BUY",
      "signal_date": "2026-07-30",
      "entry_price": 7.33,
      "allocated_usd": 500,
      "shares": 68.2128,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 8.43,
      "stop_loss": 7.18,
      "max_hold_date": "2026-08-03",
      "daily_prices": {
        "2026-07-31": {
          "open": 7.3,
          "high": 7.52,
          "low": 7.3,
          "close": 7.48,
          "pnl_pct": 2.05
        },
        "2026-08-03": {
          "open": 7.49,
          "high": 7.57,
          "low": 7.2,
          "close": 7.4,
          "pnl_pct": 0.95
        }
      },
      "close_date": "2026-08-03",
      "close_price": 7.4,
      "final_pnl_pct": 0.95,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 1.94,
      "position_usd": 204.54
    },
    {
      "ticker": "HBCP",
      "name": "Home Bancorp",
      "action": "BUY",
      "signal_date": "2026-07-30",
      "entry_price": 70.17,
      "allocated_usd": 500,
      "shares": 7.1256,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 80.7,
      "stop_loss": 68.77,
      "max_hold_date": "2026-08-03",
      "daily_prices": {
        "2026-07-31": {
          "open": 69.94,
          "high": 71.73,
          "low": 69.56,
          "close": 70.65,
          "pnl_pct": 0.68
        },
        "2026-08-03": {
          "open": 71.21,
          "high": 72.32,
          "low": 70.69,
          "close": 71.73,
          "pnl_pct": 2.22
        }
      },
      "close_date": "2026-08-03",
      "close_price": 71.73,
      "final_pnl_pct": 2.22,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 4.54,
      "position_usd": 204.54
    },
    {
      "ticker": "BANR",
      "name": "Banner公司",
      "action": "BUY",
      "signal_date": "2026-07-30",
      "entry_price": 68.82,
      "allocated_usd": 500,
      "shares": 7.2653,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 79.14,
      "stop_loss": 67.44,
      "max_hold_date": "2026-08-03",
      "daily_prices": {
        "2026-07-31": {
          "open": 68.78,
          "high": 69.58,
          "low": 68.12,
          "close": 69.39,
          "pnl_pct": 0.83
        },
        "2026-08-03": {
          "open": 70.06,
          "high": 70.77,
          "low": 69.34,
          "close": 69.52,
          "pnl_pct": 1.02
        }
      },
      "close_date": "2026-08-03",
      "close_price": 69.52,
      "final_pnl_pct": 1.02,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 2.09,
      "position_usd": 204.54
    },
    {
      "ticker": "CDNA",
      "name": "CareDx",
      "action": "BUY",
      "signal_date": "2026-08-04",
      "entry_price": 47.09,
      "allocated_usd": 500,
      "shares": 10.618,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 54.15,
      "stop_loss": 46.15,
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
      "close_price": 46.15,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.13,
      "position_usd": 206.33
    },
    {
      "ticker": "RCKY",
      "name": "Rocky Brands",
      "action": "BUY",
      "signal_date": "2026-08-04",
      "entry_price": 50.12,
      "allocated_usd": 500,
      "shares": 9.9761,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 57.64,
      "stop_loss": 49.12,
      "max_hold_date": "2026-08-06",
      "daily_prices": {
        "2026-08-05": {
          "open": 49.76,
          "high": 49.83,
          "low": 48.88,
          "close": 49.6,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-08-05",
      "close_price": 49.12,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.13,
      "position_usd": 206.33
    },
    {
      "ticker": "MSBI",
      "name": "Midland States Bancorp",
      "action": "BUY",
      "signal_date": "2026-08-04",
      "entry_price": 33.84,
      "allocated_usd": 500,
      "shares": 14.7754,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 38.92,
      "stop_loss": 33.16,
      "max_hold_date": "2026-08-06",
      "daily_prices": {
        "2026-08-05": {
          "open": 34.39,
          "high": 34.39,
          "low": 33.2,
          "close": 33.55,
          "pnl_pct": -0.86
        },
        "2026-08-06": {
          "open": 33.8,
          "high": 34.02,
          "low": 33.06,
          "close": 33.08,
          "pnl_pct": -2.01
        }
      },
      "close_date": "2026-08-06",
      "close_price": 33.16,
      "final_pnl_pct": -2.01,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.15,
      "position_usd": 206.33
    },
    {
      "ticker": "CHEF",
      "name": "The Chefs' Warehouse",
      "action": "BUY",
      "signal_date": "2026-08-04",
      "entry_price": 110.02,
      "allocated_usd": 500,
      "shares": 4.5446,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 126.52,
      "stop_loss": 107.82,
      "max_hold_date": "2026-08-06",
      "daily_prices": {
        "2026-08-05": {
          "open": 111.06,
          "high": 112.0,
          "low": 108.2,
          "close": 108.54,
          "pnl_pct": -1.35
        },
        "2026-08-06": {
          "open": 109.59,
          "high": 111.75,
          "low": 108.88,
          "close": 109.14,
          "pnl_pct": -0.8
        }
      },
      "close_date": "2026-08-06",
      "close_price": 109.14,
      "final_pnl_pct": -0.8,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -1.65,
      "position_usd": 206.33
    },
    {
      "ticker": "CDNA",
      "name": "CareDx",
      "action": "BUY",
      "signal_date": "2026-08-05",
      "entry_price": 45.5,
      "allocated_usd": 500,
      "shares": 10.989,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 52.32,
      "stop_loss": 44.59,
      "max_hold_date": "2026-08-07",
      "daily_prices": {
        "2026-08-06": {
          "open": 46.0,
          "high": 46.0,
          "low": 44.58,
          "close": 44.81,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-08-06",
      "close_price": 44.59,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.11,
      "position_usd": 205.5
    },
    {
      "ticker": "CROX",
      "name": "Crocs",
      "action": "BUY",
      "signal_date": "2026-08-05",
      "entry_price": 137.32,
      "allocated_usd": 500,
      "shares": 3.6411,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 157.92,
      "stop_loss": 134.57,
      "max_hold_date": "2026-08-07",
      "daily_prices": {
        "2026-08-06": {
          "open": 136.77,
          "high": 138.62,
          "low": 133.78,
          "close": 134.18,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-08-06",
      "close_price": 134.57,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.11,
      "position_usd": 205.5
    },
    {
      "ticker": "INFU",
      "name": "InfuSystem",
      "action": "BUY",
      "signal_date": "2026-08-06",
      "entry_price": 11.87,
      "allocated_usd": 500,
      "shares": 42.123,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 13.65,
      "stop_loss": 11.63,
      "max_hold_date": "2026-08-10",
      "daily_prices": {
        "2026-08-07": {
          "open": 11.82,
          "high": 12.49,
          "low": 11.59,
          "close": 12.49,
          "pnl_pct": -2.02
        }
      },
      "close_date": "2026-08-07",
      "close_price": 11.63,
      "final_pnl_pct": -2.02,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.12,
      "position_usd": 204.1
    },
    {
      "ticker": "MBIN",
      "name": "Merchants Bancorp",
      "action": "BUY",
      "signal_date": "2026-08-06",
      "entry_price": 53.81,
      "allocated_usd": 500,
      "shares": 9.292,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 61.88,
      "stop_loss": 52.73,
      "max_hold_date": "2026-08-10",
      "daily_prices": {
        "2026-08-07": {
          "open": 53.61,
          "high": 54.42,
          "low": 52.65,
          "close": 54.0,
          "pnl_pct": -2.01
        }
      },
      "close_date": "2026-08-07",
      "close_price": 52.73,
      "final_pnl_pct": -2.01,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.1,
      "position_usd": 204.1
    },
    {
      "ticker": "RCKY",
      "name": "Rocky Brands",
      "action": "BUY",
      "signal_date": "2026-08-06",
      "entry_price": 49.36,
      "allocated_usd": 500,
      "shares": 10.1297,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 56.76,
      "stop_loss": 48.37,
      "max_hold_date": "2026-08-10",
      "daily_prices": {
        "2026-08-07": {
          "open": 49.51,
          "high": 49.93,
          "low": 48.56,
          "close": 48.89,
          "pnl_pct": -0.95
        },
        "2026-08-10": {
          "open": 48.89,
          "high": 49.45,
          "low": 47.55,
          "close": 48.28,
          "pnl_pct": -2.01
        }
      },
      "close_date": "2026-08-10",
      "close_price": 48.37,
      "final_pnl_pct": -2.01,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.1,
      "position_usd": 204.1
    },
    {
      "ticker": "CDNA",
      "name": "CareDx",
      "action": "BUY",
      "signal_date": "2026-08-06",
      "entry_price": 44.81,
      "allocated_usd": 500,
      "shares": 11.1582,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 51.53,
      "stop_loss": 43.91,
      "max_hold_date": "2026-08-10",
      "daily_prices": {
        "2026-08-07": {
          "open": 44.88,
          "high": 46.74,
          "low": 44.57,
          "close": 46.69,
          "pnl_pct": 4.2
        },
        "2026-08-10": {
          "open": 46.58,
          "high": 48.29,
          "low": 46.09,
          "close": 47.07,
          "pnl_pct": 5.04
        }
      },
      "close_date": "2026-08-10",
      "close_price": 47.07,
      "final_pnl_pct": 5.04,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 10.29,
      "position_usd": 204.1
    },
    {
      "ticker": "CMCO",
      "name": "哥伦布麦金农",
      "action": "BUY",
      "signal_date": "2026-08-07",
      "entry_price": 20.13,
      "allocated_usd": 500,
      "shares": 24.8385,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 23.15,
      "stop_loss": 19.73,
      "max_hold_date": "2026-08-11",
      "daily_prices": {
        "2026-08-10": {
          "open": 20.48,
          "high": 20.48,
          "low": 19.0,
          "close": 19.23,
          "pnl_pct": -1.99
        }
      },
      "close_date": "2026-08-10",
      "close_price": 19.73,
      "final_pnl_pct": -1.99,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.05,
      "position_usd": 203.28
    },
    {
      "ticker": "RCKY",
      "name": "洛基品牌",
      "action": "BUY",
      "signal_date": "2026-08-07",
      "entry_price": 48.89,
      "allocated_usd": 500,
      "shares": 10.227,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 56.22,
      "stop_loss": 47.91,
      "max_hold_date": "2026-08-11",
      "daily_prices": {
        "2026-08-10": {
          "open": 48.89,
          "high": 49.45,
          "low": 47.55,
          "close": 48.28,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-08-10",
      "close_price": 47.91,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.07,
      "position_usd": 203.28
    },
    {
      "ticker": "PGEN",
      "name": "精密基因组",
      "action": "BUY",
      "signal_date": "2026-08-11",
      "entry_price": 6.86,
      "allocated_usd": 500,
      "shares": 72.8863,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 7.89,
      "stop_loss": 6.72,
      "max_hold_date": "2026-08-13",
      "daily_prices": {
        "2026-08-12": {
          "open": 6.88,
          "high": 6.95,
          "low": 6.65,
          "close": 6.85,
          "pnl_pct": -2.04
        }
      },
      "close_date": "2026-08-12",
      "close_price": 6.72,
      "final_pnl_pct": -2.04,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.14,
      "position_usd": 203.08
    },
    {
      "ticker": "INFU",
      "name": "InfuSystem",
      "action": "BUY",
      "signal_date": "2026-08-11",
      "entry_price": 12.46,
      "allocated_usd": 500,
      "shares": 40.1284,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 14.33,
      "stop_loss": 12.21,
      "max_hold_date": "2026-08-13",
      "daily_prices": {
        "2026-08-12": {
          "open": 12.4,
          "high": 12.4,
          "low": 12.03,
          "close": 12.24,
          "pnl_pct": -2.01
        }
      },
      "close_date": "2026-08-12",
      "close_price": 12.21,
      "final_pnl_pct": -2.01,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.08,
      "position_usd": 203.08
    },
    {
      "ticker": "WEYS",
      "name": "Weyco Group",
      "action": "BUY",
      "signal_date": "2026-08-11",
      "entry_price": 44.81,
      "allocated_usd": 500,
      "shares": 11.1582,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 51.53,
      "stop_loss": 43.91,
      "max_hold_date": "2026-08-13",
      "daily_prices": {
        "2026-08-12": {
          "open": 44.84,
          "high": 44.92,
          "low": 41.9,
          "close": 44.67,
          "pnl_pct": -2.01
        }
      },
      "close_date": "2026-08-12",
      "close_price": 43.91,
      "final_pnl_pct": -2.01,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.08,
      "position_usd": 203.08
    },
    {
      "ticker": "ESCA",
      "name": "埃斯卡隆",
      "action": "BUY",
      "signal_date": "2026-08-11",
      "entry_price": 20.59,
      "allocated_usd": 500,
      "shares": 24.2836,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 23.68,
      "stop_loss": 20.18,
      "max_hold_date": "2026-08-13",
      "daily_prices": {
        "2026-08-12": {
          "open": 20.54,
          "high": 20.83,
          "low": 20.34,
          "close": 20.48,
          "pnl_pct": -0.53
        },
        "2026-08-13": {
          "open": 20.87,
          "high": 21.2,
          "low": 20.4,
          "close": 20.65,
          "pnl_pct": 0.29
        }
      },
      "close_date": "2026-08-13",
      "close_price": 20.65,
      "final_pnl_pct": 0.29,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 0.59,
      "position_usd": 203.08
    },
    {
      "ticker": "WEYS",
      "name": "威科集团",
      "action": "BUY",
      "signal_date": "2026-08-12",
      "entry_price": 44.67,
      "allocated_usd": 500,
      "shares": 11.1932,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 51.37,
      "stop_loss": 43.78,
      "max_hold_date": "2026-08-14",
      "daily_prices": {
        "2026-08-13": {
          "open": 44.38,
          "high": 44.82,
          "low": 43.14,
          "close": 43.78,
          "pnl_pct": -1.99
        }
      },
      "close_date": "2026-08-13",
      "close_price": 43.78,
      "final_pnl_pct": -1.99,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.02,
      "position_usd": 201.85
    },
    {
      "ticker": "LQDT",
      "name": "流动性服务",
      "action": "BUY",
      "signal_date": "2026-08-12",
      "entry_price": 43.11,
      "allocated_usd": 500,
      "shares": 11.5982,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 49.58,
      "stop_loss": 42.25,
      "max_hold_date": "2026-08-14",
      "daily_prices": {
        "2026-08-13": {
          "open": 43.22,
          "high": 43.38,
          "low": 41.89,
          "close": 42.94,
          "pnl_pct": -1.99
        }
      },
      "close_date": "2026-08-13",
      "close_price": 42.25,
      "final_pnl_pct": -1.99,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.02,
      "position_usd": 201.85
    },
    {
      "ticker": "WTTR",
      "name": "水处理科技",
      "action": "BUY",
      "signal_date": "2026-08-12",
      "entry_price": 21.12,
      "allocated_usd": 500,
      "shares": 23.6742,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 24.29,
      "stop_loss": 20.7,
      "max_hold_date": "2026-08-14",
      "daily_prices": {
        "2026-08-13": {
          "open": 20.98,
          "high": 21.2,
          "low": 20.25,
          "close": 20.28,
          "pnl_pct": -1.99
        }
      },
      "close_date": "2026-08-13",
      "close_price": 20.7,
      "final_pnl_pct": -1.99,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.01,
      "position_usd": 201.33
    },
    {
      "ticker": "TISI",
      "name": "Team Inc.",
      "action": "BUY",
      "signal_date": "2026-08-13",
      "entry_price": 22.16,
      "allocated_usd": 500,
      "shares": 22.5632,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 25.48,
      "stop_loss": 21.72,
      "max_hold_date": "2026-08-17",
      "daily_prices": {
        "2026-08-14": {
          "open": 22.24,
          "high": 22.38,
          "low": 21.34,
          "close": 22.12,
          "pnl_pct": -1.99
        }
      },
      "close_date": "2026-08-14",
      "close_price": 21.72,
      "final_pnl_pct": -1.99,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -3.99,
      "position_usd": 200.71
    },
    {
      "ticker": "WEYS",
      "name": "Weyco Group",
      "action": "BUY",
      "signal_date": "2026-08-13",
      "entry_price": 43.78,
      "allocated_usd": 500,
      "shares": 11.4207,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 50.35,
      "stop_loss": 42.9,
      "max_hold_date": "2026-08-17",
      "daily_prices": {
        "2026-08-14": {
          "open": 43.47,
          "high": 43.9,
          "low": 42.87,
          "close": 43.26,
          "pnl_pct": -2.01
        }
      },
      "close_date": "2026-08-14",
      "close_price": 42.9,
      "final_pnl_pct": -2.01,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.03,
      "position_usd": 200.71
    },
    {
      "ticker": "LQDT",
      "name": "Liquidity Services",
      "action": "BUY",
      "signal_date": "2026-08-13",
      "entry_price": 42.94,
      "allocated_usd": 500,
      "shares": 11.6442,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 49.38,
      "stop_loss": 42.08,
      "max_hold_date": "2026-08-17",
      "daily_prices": {
        "2026-08-14": {
          "open": 43.04,
          "high": 43.53,
          "low": 42.93,
          "close": 43.47,
          "pnl_pct": 1.23
        },
        "2026-08-17": {
          "open": 43.19,
          "high": 43.65,
          "low": 42.65,
          "close": 42.71,
          "pnl_pct": -0.54
        }
      },
      "close_date": "2026-08-17",
      "close_price": 42.71,
      "final_pnl_pct": -0.54,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -1.08,
      "position_usd": 200.71
    },
    {
      "ticker": "DXPE",
      "name": "DXP Enterprises",
      "action": "BUY",
      "signal_date": "2026-08-13",
      "entry_price": 193.1,
      "allocated_usd": 500,
      "shares": 2.5893,
      "actual_position_usd": 499.99,
      "entry_commission": 1.0,
      "take_profit": 222.06,
      "stop_loss": 189.24,
      "max_hold_date": "2026-08-17",
      "daily_prices": {
        "2026-08-14": {
          "open": 193.13,
          "high": 203.3,
          "low": 191.12,
          "close": 200.84,
          "pnl_pct": 4.01
        },
        "2026-08-17": {
          "open": 199.03,
          "high": 205.78,
          "low": 197.63,
          "close": 199.91,
          "pnl_pct": 3.53
        }
      },
      "close_date": "2026-08-17",
      "close_price": 199.91,
      "final_pnl_pct": 3.53,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 6.87,
      "position_usd": 194.54
    },
    {
      "ticker": "TCMD",
      "name": "Tactile Systems Technology",
      "action": "BUY",
      "signal_date": "2026-08-14",
      "entry_price": 24.2,
      "allocated_usd": 500,
      "shares": 20.6612,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 27.83,
      "stop_loss": 23.72,
      "max_hold_date": "2026-08-18",
      "daily_prices": {
        "2026-08-17": {
          "open": 24.04,
          "high": 24.64,
          "low": 23.34,
          "close": 24.59,
          "pnl_pct": -1.98
        }
      },
      "close_date": "2026-08-17",
      "close_price": 23.72,
      "final_pnl_pct": -1.98,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -3.96,
      "position_usd": 199.91
    },
    {
      "ticker": "LQDT",
      "name": "Liquidity Services",
      "action": "BUY",
      "signal_date": "2026-08-14",
      "entry_price": 43.47,
      "allocated_usd": 500,
      "shares": 11.5022,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 49.99,
      "stop_loss": 42.6,
      "max_hold_date": "2026-08-18",
      "daily_prices": {
        "2026-08-17": {
          "open": 43.19,
          "high": 43.65,
          "low": 42.65,
          "close": 42.71,
          "pnl_pct": -1.75
        },
        "2026-08-18": {
          "open": 42.98,
          "high": 43.32,
          "low": 42.38,
          "close": 43.26,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-08-18",
      "close_price": 42.6,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -3.87,
      "position_usd": 193.48
    },
    {
      "ticker": "TISI",
      "name": "Team Inc.",
      "action": "BUY",
      "signal_date": "2026-08-18",
      "entry_price": 23.32,
      "allocated_usd": 500,
      "shares": 21.4408,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 26.82,
      "stop_loss": 22.85,
      "max_hold_date": "2026-08-20",
      "daily_prices": {
        "2026-08-19": {
          "open": 23.32,
          "high": 23.75,
          "low": 22.46,
          "close": 22.46,
          "pnl_pct": -2.02
        }
      },
      "close_date": "2026-08-19",
      "close_price": 22.85,
      "final_pnl_pct": -2.02,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.03,
      "position_usd": 199.7
    },
    {
      "ticker": "RRGB",
      "name": "Red Robin Gourmet Burgers",
      "action": "BUY",
      "signal_date": "2026-08-18",
      "entry_price": 10.21,
      "allocated_usd": 500,
      "shares": 48.9716,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 11.74,
      "stop_loss": 10.01,
      "max_hold_date": "2026-08-20",
      "daily_prices": {
        "2026-08-19": {
          "open": 10.23,
          "high": 10.27,
          "low": 9.47,
          "close": 9.51,
          "pnl_pct": -1.96
        }
      },
      "close_date": "2026-08-19",
      "close_price": 10.01,
      "final_pnl_pct": -1.96,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -3.91,
      "position_usd": 199.7
    },
    {
      "ticker": "DIOD",
      "name": "Diodes Incorporated",
      "action": "BUY",
      "signal_date": "2026-08-18",
      "entry_price": 99.1,
      "allocated_usd": 500,
      "shares": 5.0454,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 113.96,
      "stop_loss": 97.12,
      "max_hold_date": "2026-08-20",
      "daily_prices": {
        "2026-08-19": {
          "open": 100.89,
          "high": 100.89,
          "low": 91.9,
          "close": 94.32,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-08-19",
      "close_price": 97.12,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -3.99,
      "position_usd": 199.7
    },
    {
      "ticker": "JBSS",
      "name": "John B. Sanfilippo & Son",
      "action": "BUY",
      "signal_date": "2026-08-18",
      "entry_price": 80.69,
      "allocated_usd": 500,
      "shares": 6.1966,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 92.79,
      "stop_loss": 79.08,
      "max_hold_date": "2026-08-20",
      "daily_prices": {
        "2026-08-19": {
          "open": 81.17,
          "high": 82.26,
          "low": 77.92,
          "close": 78.6,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-08-19",
      "close_price": 79.08,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -3.75,
      "position_usd": 187.49
    },
    {
      "ticker": "SMCI",
      "name": "超微电脑",
      "action": "BUY",
      "signal_date": "2026-08-19",
      "entry_price": 36.58,
      "allocated_usd": 500,
      "shares": 13.6687,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 42.07,
      "stop_loss": 35.85,
      "max_hold_date": "2026-08-21",
      "daily_prices": {
        "2026-08-20": {
          "open": 36.9,
          "high": 38.74,
          "low": 35.58,
          "close": 36.5,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-08-20",
      "close_price": 35.85,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -3.96,
      "position_usd": 198.13
    },
    {
      "ticker": "DKNG",
      "name": "DraftKings",
      "action": "BUY",
      "signal_date": "2026-08-19",
      "entry_price": 25.31,
      "allocated_usd": 500,
      "shares": 19.755,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 29.11,
      "stop_loss": 24.8,
      "max_hold_date": "2026-08-21",
      "daily_prices": {
        "2026-08-20": {
          "open": 25.31,
          "high": 26.13,
          "low": 24.61,
          "close": 25.03,
          "pnl_pct": -2.02
        }
      },
      "close_date": "2026-08-20",
      "close_price": 24.8,
      "final_pnl_pct": -2.02,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.0,
      "position_usd": 198.13
    },
    {
      "ticker": "MARA",
      "name": "马拉松数字控股",
      "action": "BUY",
      "signal_date": "2026-08-19",
      "entry_price": 9.65,
      "allocated_usd": 500,
      "shares": 51.8135,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 11.1,
      "stop_loss": 9.46,
      "max_hold_date": "2026-08-21",
      "daily_prices": {
        "2026-08-20": {
          "open": 10.21,
          "high": 11.19,
          "low": 9.96,
          "close": 11.15,
          "pnl_pct": 15.03
        }
      },
      "close_date": "2026-08-20",
      "close_price": 11.1,
      "final_pnl_pct": 15.03,
      "close_reason": "take_profit",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 29.78,
      "position_usd": 198.13
    },
    {
      "ticker": "PLTR",
      "name": "帕兰提尔",
      "action": "BUY",
      "signal_date": "2026-08-19",
      "entry_price": 175.19,
      "allocated_usd": 500,
      "shares": 2.854,
      "actual_position_usd": 499.99,
      "entry_commission": 1.0,
      "take_profit": 201.47,
      "stop_loss": 171.69,
      "max_hold_date": "2026-08-21",
      "daily_prices": {
        "2026-08-20": {
          "open": 175.88,
          "high": 176.46,
          "low": 172.03,
          "close": 173.96,
          "pnl_pct": -0.7
        },
        "2026-08-21": {
          "open": 173.98,
          "high": 182.44,
          "low": 172.55,
          "close": 179.94,
          "pnl_pct": 2.71
        }
      },
      "close_date": "2026-08-21",
      "close_price": 179.94,
      "final_pnl_pct": 2.71,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 4.78,
      "position_usd": 176.51
    },
    {
      "ticker": "RRGB",
      "name": "Red Robin Gourmet Burgers",
      "action": "BUY",
      "signal_date": "2026-08-20",
      "entry_price": 9.42,
      "allocated_usd": 500,
      "shares": 53.0786,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 10.83,
      "stop_loss": 9.23,
      "max_hold_date": "2026-08-24",
      "daily_prices": {
        "2026-08-21": {
          "open": 9.5,
          "high": 10.0,
          "low": 9.21,
          "close": 9.99,
          "pnl_pct": -2.02
        }
      },
      "close_date": "2026-08-21",
      "close_price": 9.23,
      "final_pnl_pct": -2.02,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -4.05,
      "position_usd": 200.31
    },
    {
      "ticker": "WTBA",
      "name": "West Bancorporation",
      "action": "BUY",
      "signal_date": "2026-08-20",
      "entry_price": 28.22,
      "allocated_usd": 500,
      "shares": 17.7179,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 32.45,
      "stop_loss": 27.66,
      "max_hold_date": "2026-08-24",
      "daily_prices": {
        "2026-08-21": {
          "open": 28.38,
          "high": 28.51,
          "low": 27.35,
          "close": 28.3,
          "pnl_pct": -1.98
        }
      },
      "close_date": "2026-08-21",
      "close_price": 27.66,
      "final_pnl_pct": -1.98,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -3.97,
      "position_usd": 200.31
    },
    {
      "ticker": "JBSS",
      "name": "John B. Sanfilippo & Son",
      "action": "BUY",
      "signal_date": "2026-08-20",
      "entry_price": 73.24,
      "allocated_usd": 500,
      "shares": 6.8269,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 84.23,
      "stop_loss": 71.78,
      "max_hold_date": "2026-08-24",
      "daily_prices": {
        "2026-08-21": {
          "open": 73.4,
          "high": 74.14,
          "low": 70.16,
          "close": 71.27,
          "pnl_pct": -1.99
        }
      },
      "close_date": "2026-08-21",
      "close_price": 71.78,
      "final_pnl_pct": -1.99,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -3.99,
      "position_usd": 200.31
    },
    {
      "ticker": "TCMD",
      "name": "Tactile Systems Technology",
      "action": "BUY",
      "signal_date": "2026-08-25",
      "entry_price": 23.58,
      "allocated_usd": 500,
      "shares": 21.2044,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 27.12,
      "stop_loss": 23.11,
      "max_hold_date": "2026-08-27",
      "daily_prices": {
        "2026-08-26": {
          "open": 23.58,
          "high": 23.6,
          "low": 23.1,
          "close": 23.51,
          "pnl_pct": -1.99
        }
      },
      "close_date": "2026-08-26",
      "close_price": 23.11,
      "final_pnl_pct": -1.99,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -3.97,
      "position_usd": 199.59
    },
    {
      "ticker": "SCSC",
      "name": "Scansource",
      "action": "BUY",
      "signal_date": "2026-08-25",
      "entry_price": 56.19,
      "allocated_usd": 500,
      "shares": 8.8984,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 64.62,
      "stop_loss": 55.07,
      "max_hold_date": "2026-08-27",
      "daily_prices": {
        "2026-08-26": {
          "open": 56.09,
          "high": 56.6,
          "low": 55.0,
          "close": 56.17,
          "pnl_pct": -1.99
        }
      },
      "close_date": "2026-08-26",
      "close_price": 55.07,
      "final_pnl_pct": -1.99,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -3.97,
      "position_usd": 199.59
    },
    {
      "ticker": "VIRT",
      "name": "Virtu Financial",
      "action": "BUY",
      "signal_date": "2026-08-25",
      "entry_price": 64.69,
      "allocated_usd": 500,
      "shares": 7.7292,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 74.39,
      "stop_loss": 63.4,
      "max_hold_date": "2026-08-27",
      "daily_prices": {
        "2026-08-26": {
          "open": 64.42,
          "high": 65.67,
          "low": 64.25,
          "close": 65.23,
          "pnl_pct": 0.83
        },
        "2026-08-27": {
          "open": 64.91,
          "high": 66.54,
          "low": 64.89,
          "close": 66.52,
          "pnl_pct": 2.83
        }
      },
      "close_date": "2026-08-27",
      "close_price": 66.52,
      "final_pnl_pct": 2.83,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 5.65,
      "position_usd": 199.59
    },
    {
      "ticker": "TSBK",
      "name": "Timberland Bancorp",
      "action": "BUY",
      "signal_date": "2026-08-25",
      "entry_price": 45.74,
      "allocated_usd": 500,
      "shares": 10.9314,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 52.6,
      "stop_loss": 44.83,
      "max_hold_date": "2026-08-27",
      "daily_prices": {
        "2026-08-26": {
          "open": 45.99,
          "high": 45.99,
          "low": 45.4,
          "close": 45.87,
          "pnl_pct": 0.28
        },
        "2026-08-27": {
          "open": 45.84,
          "high": 46.29,
          "low": 45.42,
          "close": 45.94,
          "pnl_pct": 0.44
        }
      },
      "close_date": "2026-08-27",
      "close_price": 45.94,
      "final_pnl_pct": 0.44,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 0.82,
      "position_usd": 186.73
    },
    {
      "ticker": "XNCR",
      "name": "Xencor",
      "action": "BUY",
      "signal_date": "2026-08-26",
      "entry_price": 28.44,
      "allocated_usd": 500,
      "shares": 17.5809,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 32.71,
      "stop_loss": 27.87,
      "max_hold_date": "2026-08-28",
      "daily_prices": {
        "2026-08-27": {
          "open": 28.16,
          "high": 28.94,
          "low": 27.8,
          "close": 28.88,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-08-27",
      "close_price": 27.87,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -3.98,
      "position_usd": 198.8
    },
    {
      "ticker": "TCMD",
      "name": "Tactile Systems",
      "action": "BUY",
      "signal_date": "2026-08-26",
      "entry_price": 23.51,
      "allocated_usd": 500,
      "shares": 21.2675,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 27.04,
      "stop_loss": 23.04,
      "max_hold_date": "2026-08-28",
      "daily_prices": {
        "2026-08-27": {
          "open": 23.3,
          "high": 23.74,
          "low": 23.01,
          "close": 23.11,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-08-27",
      "close_price": 23.04,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -3.85,
      "position_usd": 192.44
    },
    {
      "ticker": "EZPW",
      "name": "第一现金服务",
      "action": "BUY",
      "signal_date": "2026-08-27",
      "entry_price": 34.41,
      "allocated_usd": 500,
      "shares": 14.5307,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 39.57,
      "stop_loss": 33.72,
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
      "close_price": 33.72,
      "final_pnl_pct": -2.01,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -3.99,
      "position_usd": 198.66
    },
    {
      "ticker": "XNCR",
      "name": "Xencor",
      "action": "BUY",
      "signal_date": "2026-08-27",
      "entry_price": 28.88,
      "allocated_usd": 500,
      "shares": 17.313,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 33.21,
      "stop_loss": 28.3,
      "max_hold_date": "2026-08-31",
      "daily_prices": {
        "2026-08-28": {
          "open": 28.97,
          "high": 28.97,
          "low": 25.81,
          "close": 26.06,
          "pnl_pct": -2.01
        }
      },
      "close_date": "2026-08-28",
      "close_price": 28.3,
      "final_pnl_pct": -2.01,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -3.99,
      "position_usd": 198.66
    },
    {
      "ticker": "SCSC",
      "name": "Scansource",
      "action": "BUY",
      "signal_date": "2026-08-27",
      "entry_price": 58.1,
      "allocated_usd": 500,
      "shares": 8.6059,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 66.81,
      "stop_loss": 56.94,
      "max_hold_date": "2026-08-31",
      "daily_prices": {
        "2026-08-28": {
          "open": 58.15,
          "high": 59.31,
          "low": 56.32,
          "close": 56.55,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-08-28",
      "close_price": 56.94,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -3.97,
      "position_usd": 198.66
    },
    {
      "ticker": "TISI",
      "name": "Team",
      "action": "BUY",
      "signal_date": "2026-08-27",
      "entry_price": 23.94,
      "allocated_usd": 500,
      "shares": 20.8855,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 27.53,
      "stop_loss": 23.46,
      "max_hold_date": "2026-08-31",
      "daily_prices": {
        "2026-08-28": {
          "open": 24.3,
          "high": 25.33,
          "low": 24.15,
          "close": 24.74,
          "pnl_pct": 3.34
        },
        "2026-08-31": {
          "open": 24.57,
          "high": 25.0,
          "low": 24.26,
          "close": 24.65,
          "pnl_pct": 2.97
        }
      },
      "close_date": "2026-08-31",
      "close_price": 24.65,
      "final_pnl_pct": 2.97,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 5.35,
      "position_usd": 180.22
    },
    {
      "ticker": "EZPW",
      "name": "EZCORP",
      "action": "BUY",
      "signal_date": "2026-08-28",
      "entry_price": 33.0,
      "allocated_usd": 500,
      "shares": 15.1515,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 37.95,
      "stop_loss": 32.34,
      "max_hold_date": "2026-09-01",
      "daily_prices": {
        "2026-08-31": {
          "open": 32.7,
          "high": 33.13,
          "low": 31.86,
          "close": 32.32,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-08-31",
      "close_price": 32.34,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -3.95,
      "position_usd": 197.47
    },
    {
      "ticker": "SCSC",
      "name": "施乐控股",
      "action": "BUY",
      "signal_date": "2026-08-28",
      "entry_price": 56.55,
      "allocated_usd": 500,
      "shares": 8.8417,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 65.03,
      "stop_loss": 55.42,
      "max_hold_date": "2026-09-01",
      "daily_prices": {
        "2026-08-31": {
          "open": 56.42,
          "high": 57.63,
          "low": 55.59,
          "close": 57.09,
          "pnl_pct": 0.95
        },
        "2026-09-01": {
          "open": 56.56,
          "high": 57.31,
          "low": 55.79,
          "close": 56.24,
          "pnl_pct": -0.55
        }
      },
      "close_date": "2026-09-01",
      "close_price": 56.24,
      "final_pnl_pct": -0.55,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -1.09,
      "position_usd": 197.47
    },
    {
      "ticker": "VIRT",
      "name": "Virtu Financial",
      "action": "BUY",
      "signal_date": "2026-08-28",
      "entry_price": 65.87,
      "allocated_usd": 500,
      "shares": 7.5907,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 75.75,
      "stop_loss": 64.55,
      "max_hold_date": "2026-09-01",
      "daily_prices": {
        "2026-08-31": {
          "open": 65.98,
          "high": 67.14,
          "low": 65.07,
          "close": 65.13,
          "pnl_pct": -1.12
        },
        "2026-09-01": {
          "open": 65.11,
          "high": 66.2,
          "low": 63.38,
          "close": 65.05,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-09-01",
      "close_price": 64.55,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -3.78,
      "position_usd": 189.1
    },
    {
      "ticker": "XNCR",
      "name": "Xencor",
      "action": "BUY",
      "signal_date": "2026-09-01",
      "entry_price": 27.91,
      "allocated_usd": 500,
      "shares": 17.9147,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 32.1,
      "stop_loss": 27.35,
      "max_hold_date": "2026-09-03",
      "daily_prices": {
        "2026-09-02": {
          "open": 28.2,
          "high": 28.98,
          "low": 26.04,
          "close": 26.9,
          "pnl_pct": -2.01
        }
      },
      "close_date": "2026-09-02",
      "close_price": 27.35,
      "final_pnl_pct": -2.01,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -3.96,
      "position_usd": 197.12
    },
    {
      "ticker": "URBN",
      "name": "Urban Outfitters",
      "action": "BUY",
      "signal_date": "2026-09-01",
      "entry_price": 79.29,
      "allocated_usd": 500,
      "shares": 6.306,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 91.18,
      "stop_loss": 77.7,
      "max_hold_date": "2026-09-03",
      "daily_prices": {
        "2026-09-02": {
          "open": 78.84,
          "high": 79.59,
          "low": 77.82,
          "close": 78.75,
          "pnl_pct": -0.68
        },
        "2026-09-03": {
          "open": 79.93,
          "high": 81.37,
          "low": 78.41,
          "close": 80.58,
          "pnl_pct": 1.63
        }
      },
      "close_date": "2026-09-03",
      "close_price": 80.58,
      "final_pnl_pct": 1.63,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 3.21,
      "position_usd": 197.12
    },
    {
      "ticker": "TISI",
      "name": "Team Inc.",
      "action": "BUY",
      "signal_date": "2026-09-01",
      "entry_price": 24.75,
      "allocated_usd": 500,
      "shares": 20.202,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 28.46,
      "stop_loss": 24.25,
      "max_hold_date": "2026-09-03",
      "daily_prices": {
        "2026-09-02": {
          "open": 24.59,
          "high": 26.76,
          "low": 24.3,
          "close": 26.52,
          "pnl_pct": 7.15
        },
        "2026-09-03": {
          "open": 26.6,
          "high": 27.99,
          "low": 26.42,
          "close": 26.75,
          "pnl_pct": 8.08
        }
      },
      "close_date": "2026-09-03",
      "close_price": 26.75,
      "final_pnl_pct": 8.08,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 15.93,
      "position_usd": 197.12
    },
    {
      "ticker": "MVBF",
      "name": "MVB Financial",
      "action": "BUY",
      "signal_date": "2026-09-01",
      "entry_price": 30.03,
      "allocated_usd": 500,
      "shares": 16.65,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 34.53,
      "stop_loss": 29.43,
      "max_hold_date": "2026-09-03",
      "daily_prices": {
        "2026-09-02": {
          "open": 30.18,
          "high": 31.04,
          "low": 30.0,
          "close": 30.62,
          "pnl_pct": 1.96
        },
        "2026-09-03": {
          "open": 30.88,
          "high": 31.0,
          "low": 30.61,
          "close": 30.68,
          "pnl_pct": 2.16
        }
      },
      "close_date": "2026-09-03",
      "close_price": 30.68,
      "final_pnl_pct": 2.16,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 3.66,
      "position_usd": 169.42
    },
    {
      "ticker": "XNCR",
      "name": "Xencor",
      "action": "BUY",
      "signal_date": "2026-09-02",
      "entry_price": 26.9,
      "allocated_usd": 500,
      "shares": 18.5874,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 30.93,
      "stop_loss": 26.36,
      "max_hold_date": "2026-09-04",
      "daily_prices": {
        "2026-09-03": {
          "open": 27.18,
          "high": 27.23,
          "low": 26.06,
          "close": 26.62,
          "pnl_pct": -2.01
        }
      },
      "close_date": "2026-09-03",
      "close_price": 26.36,
      "final_pnl_pct": -2.01,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -3.88,
      "position_usd": 193.16
    },
    {
      "ticker": "CDNA",
      "name": "CareDx",
      "action": "BUY",
      "signal_date": "2026-09-03",
      "entry_price": 49.86,
      "allocated_usd": 500,
      "shares": 10.0281,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 57.34,
      "stop_loss": 48.86,
      "max_hold_date": "2026-09-07",
      "daily_prices": {
        "2026-09-04": {
          "open": 49.65,
          "high": 50.99,
          "low": 48.68,
          "close": 50.88,
          "pnl_pct": -2.01
        }
      },
      "close_date": "2026-09-04",
      "close_price": 48.86,
      "final_pnl_pct": -2.01,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -3.99,
      "position_usd": 198.62
    },
    {
      "ticker": "CHEF",
      "name": "Chefs' Warehouse",
      "action": "BUY",
      "signal_date": "2026-09-04",
      "entry_price": 114.36,
      "allocated_usd": 500,
      "shares": 4.3722,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 131.51,
      "stop_loss": 112.07,
      "max_hold_date": "2026-09-08",
      "daily_prices": {
        "2026-09-08": {
          "open": 114.64,
          "high": 115.15,
          "low": 107.81,
          "close": 108.86,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-09-08",
      "close_price": 112.07,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -3.89,
      "position_usd": 194.62
    },
    {
      "ticker": "AOUT",
      "name": "美国户外品牌",
      "action": "BUY",
      "signal_date": "2026-09-08",
      "entry_price": 14.77,
      "allocated_usd": 500,
      "shares": 33.8524,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 16.99,
      "stop_loss": 14.47,
      "max_hold_date": "2026-09-10",
      "daily_prices": {
        "2026-09-09": {
          "open": 14.77,
          "high": 15.0,
          "low": 14.17,
          "close": 15.0,
          "pnl_pct": -2.03
        }
      },
      "close_date": "2026-09-09",
      "close_price": 14.47,
      "final_pnl_pct": -2.03,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -3.87,
      "position_usd": 190.73
    },
    {
      "ticker": "SWBI",
      "name": "史密斯威森",
      "action": "BUY",
      "signal_date": "2026-09-09",
      "entry_price": 13.16,
      "allocated_usd": 500,
      "shares": 37.9939,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 15.13,
      "stop_loss": 12.9,
      "max_hold_date": "2026-09-11",
      "daily_prices": {
        "2026-09-10": {
          "open": 13.07,
          "high": 13.1,
          "low": 12.88,
          "close": 13.05,
          "pnl_pct": -1.98
        }
      },
      "close_date": "2026-09-10",
      "close_price": 12.9,
      "final_pnl_pct": -1.98,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -3.7,
      "position_usd": 186.86
    },
    {
      "ticker": "ANDE",
      "name": "安德森公司",
      "action": "BUY",
      "signal_date": "2026-09-10",
      "entry_price": 71.66,
      "allocated_usd": 500,
      "shares": 6.9774,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 82.41,
      "stop_loss": 70.23,
      "max_hold_date": "2026-09-14",
      "daily_prices": {
        "2026-09-11": {
          "open": 71.81,
          "high": 72.19,
          "low": 70.17,
          "close": 70.75,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-09-11",
      "close_price": 70.23,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -3.66,
      "position_usd": 183.16
    },
    {
      "ticker": "ANDE",
      "name": "安德森斯",
      "action": "BUY",
      "signal_date": "2026-09-11",
      "entry_price": 70.75,
      "allocated_usd": 500,
      "shares": 7.0671,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 81.36,
      "stop_loss": 69.33,
      "max_hold_date": "2026-09-15",
      "daily_prices": {
        "2026-09-14": {
          "open": 70.95,
          "high": 71.95,
          "low": 70.31,
          "close": 71.46,
          "pnl_pct": 1.0
        },
        "2026-09-15": {
          "open": 71.51,
          "high": 72.28,
          "low": 70.69,
          "close": 71.05,
          "pnl_pct": 0.42
        }
      },
      "close_date": "2026-09-15",
      "close_price": 71.05,
      "final_pnl_pct": 0.42,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 0.75,
      "position_usd": 179.5
    },
    {
      "ticker": "FEIM",
      "name": "频率电子公司",
      "action": "BUY",
      "signal_date": "2026-09-15",
      "entry_price": 85.05,
      "allocated_usd": 500,
      "shares": 5.8789,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 97.81,
      "stop_loss": 83.35,
      "max_hold_date": "2026-09-17",
      "daily_prices": {
        "2026-09-16": {
          "open": 85.83,
          "high": 86.6,
          "low": 82.51,
          "close": 84.6,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-09-16",
      "close_price": 83.35,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -3.61,
      "position_usd": 180.25
    },
    {
      "ticker": "PSTL",
      "name": "邮政房地产信托",
      "action": "BUY",
      "signal_date": "2026-09-17",
      "entry_price": 24.01,
      "allocated_usd": 500,
      "shares": 20.8247,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 27.61,
      "stop_loss": 23.53,
      "max_hold_date": "2026-09-21",
      "daily_prices": {
        "2026-09-18": {
          "open": 24.01,
          "high": 24.2,
          "low": 23.29,
          "close": 23.37,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-09-18",
      "close_price": 23.53,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -3.53,
      "position_usd": 176.65
    },
    {
      "ticker": "FEIM",
      "name": "频率电子公司",
      "action": "BUY",
      "signal_date": "2026-09-18",
      "entry_price": 85.53,
      "allocated_usd": 500,
      "shares": 5.8459,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 98.36,
      "stop_loss": 83.82,
      "max_hold_date": "2026-09-22",
      "daily_prices": {
        "2026-09-21": {
          "open": 85.68,
          "high": 89.6,
          "low": 85.54,
          "close": 89.0,
          "pnl_pct": 4.06
        },
        "2026-09-22": {
          "open": 88.48,
          "high": 89.52,
          "low": 84.57,
          "close": 85.05,
          "pnl_pct": -0.56
        }
      },
      "close_date": "2026-09-22",
      "close_price": 85.05,
      "final_pnl_pct": -0.56,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -0.97,
      "position_usd": 173.11
    },
    {
      "ticker": "AMRX",
      "name": "阿米瑞斯制药",
      "action": "BUY",
      "signal_date": "2026-09-22",
      "entry_price": 19.5,
      "allocated_usd": 500,
      "shares": 25.641,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 22.42,
      "stop_loss": 19.11,
      "max_hold_date": "2026-09-24",
      "daily_prices": {
        "2026-09-23": {
          "open": 19.7,
          "high": 20.17,
          "low": 18.74,
          "close": 19.33,
          "pnl_pct": -2.0
        }
      },
      "close_date": "2026-09-23",
      "close_price": 19.11,
      "final_pnl_pct": -2.0,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -3.44,
      "position_usd": 172.14
    },
    {
      "ticker": "AMRX",
      "name": "阿米瑞斯制药",
      "action": "BUY",
      "signal_date": "2026-09-23",
      "entry_price": 19.33,
      "allocated_usd": 500,
      "shares": 25.8665,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 22.23,
      "stop_loss": 18.94,
      "max_hold_date": "2026-09-25",
      "daily_prices": {
        "2026-09-24": {
          "open": 19.29,
          "high": 19.86,
          "low": 19.19,
          "close": 19.81,
          "pnl_pct": 2.48
        },
        "2026-09-25": {
          "open": 20.0,
          "high": 20.0,
          "low": 19.33,
          "close": 19.77,
          "pnl_pct": 2.28
        }
      },
      "close_date": "2026-09-25",
      "close_price": 19.77,
      "final_pnl_pct": 2.28,
      "close_reason": "max_hold",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": 3.85,
      "position_usd": 168.7
    },
    {
      "ticker": "WEYS",
      "name": "Weyco Group",
      "action": "BUY",
      "signal_date": "2026-09-25",
      "entry_price": 45.63,
      "allocated_usd": 500,
      "shares": 10.9577,
      "actual_position_usd": 500.0,
      "entry_commission": 1.0,
      "take_profit": 52.47,
      "stop_loss": 44.72,
      "max_hold_date": "2026-09-29",
      "daily_prices": {
        "2026-09-28": {
          "open": 45.49,
          "high": 45.49,
          "low": 44.44,
          "close": 45.34,
          "pnl_pct": -1.99
        }
      },
      "close_date": "2026-09-28",
      "close_price": 44.72,
      "final_pnl_pct": -1.99,
      "close_reason": "stop_loss",
      "exit_commission": 1.0,
      "commission_total": 2.0,
      "realized_pnl_usd": -3.43,
      "position_usd": 172.55
    }
  ],
  "_note": "Plan H-广池 模拟盘：信号源=晨报中大盘精选，出场=H规则(TP+15%/SL-2%/2交易日/跳空>1%过滤)。与 H/H-DS 控制变量对照(只差信号来源)。",
  "stats": {
    "total_trades": 176,
    "win_trades": 45,
    "win_rate": 25.6,
    "total_realized_pnl_usd": -43.35,
    "open_unrealized_pnl_usd": 44.22,
    "portfolio_value": 2000.87,
    "total_commission_usd": 352.0,
    "skipped_gap": 72,
    "skipped_zero_shares": 0,
    "skipped_no_cash": 254,
    "updated_at": "2027-01-01"
  }
};
