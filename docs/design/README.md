# Spendly approved design

- Design link: https://claude.ai/artifact/PwTenH52TamAjk2oWALEYP
- Date sorted: 21 December 2026

These files are for reading only. Never import them or copy their HTML into the app.
Pictures are in `pictures/`, screen files in `screens/`, component files in `components/`.
If a picture and a design file disagree, stop and ask.

## Screens

| Screen | State | Pictures (light, dark) | Design files (light, dark) | Components it uses |
|---|---|---|---|---|
| Home | Ready | `home-ready-light.png`, `home-ready-dark.png` | `Main.dc.html`, `Home-dark.dc.html` | SummaryCard, CategoryTotals, ExpenseRow, AppButton |
| Home | Over budget | `home-over-light.png`, `home-over-dark.png` | `Over-light.dc.html`, `Over-dark.dc.html` | SummaryCard, CategoryTotals, ExpenseRow, AppButton |
| Home | Notice: saved in an earlier month | `home-notice-light.png`, `home-notice-dark.png` | `Notice-light.dc.html`, `Notice-dark.dc.html` | Banner, SummaryCard, CategoryTotals, ExpenseRow, AppButton |
| Home | Empty, no budget yet | `home-empty-light.png`, `home-empty-dark.png` | `Empty-light.dc.html`, `Empty-dark.dc.html` | SummaryCard, StateMessage, AppButton |
| Home | Loading | `home-loading-light.png`, `home-loading-dark.png` | `Loading-light.dc.html`, `Loading-dark.dc.html` | StateMessage, AppButton |
| Home | Error: loading failed | `home-error-light.png`, `home-error-dark.png` | `LoadError-light.dc.html`, `LoadError-dark.dc.html` | StateMessage, AppButton |
| Add expense | Typing the amount | `add-typing-light.png`, `add-typing-dark.png` | `AddTyping-light.dc.html`, `AddTyping-dark.dc.html` | FormSheet (TextField, CategoryPicker, DateField, AppButton) |
| Add expense | Filled | `add-filled-light.png`, `add-filled-dark.png` | `Add-light.dc.html`, `Add-dark.dc.html` | FormSheet (TextField, CategoryPicker, DateField, AppButton) |
| Add expense | Wrong input | `add-errors-light.png`, `add-errors-dark.png` | `AddErrors-light.dc.html`, `AddErrors-dark.dc.html` | FormSheet (TextField, CategoryPicker, DateField, AppButton) |
| Add expense | Saving failed | `add-save-failed-light.png`, `add-save-failed-dark.png` | `SaveFailed-light.dc.html`, `SaveFailed-dark.dc.html` | FormSheet (Banner, TextField, CategoryPicker, DateField, AppButton) |
| Monthly budget | Filled | `budget-filled-light.png`, `budget-filled-dark.png` | `Budget-light.dc.html`, `Budget-dark.dc.html` | FormSheet (TextField, AppButton) |

Names in brackets are the components inside FormSheet. Icon is used inside every
component except FormSheet, which only gets icons through the components in it.
The number keypad in the typing state is the phone's own. Do not build it.

## Components

Each has a file in `components/` named `<Name>.dc.html`: Icon, AppButton, TextField,
CategoryPicker, DateField, SummaryCard, CategoryTotals, ExpenseRow, Banner,
StateMessage, FormSheet.

Where each one lives in the app:

| Folder | Components |
|---|---|
| `src/shared/components` | Icon, AppButton, Banner, TextField, DateField, FormSheet |
| `src/features/expenses/components` | ExpenseRow, CategoryTotals, CategoryPicker |
| `src/features/home/components` | SummaryCard, StateMessage |

`Kit-light.dc.html` and `Kit-dark.dc.html` show all of them with their states. Their
pictures are `components-light.png` and `components-dark.png`.

## Missing from the design

Do not guess these. Stop and ask.

- Monthly budget: no wrong input, saving, saving failed or typing state is drawn.
  The plan asks for the same error messages as Add expense.
- Add expense, saving: shown on the Kit boards only, with no screen picture or file.
- Home with expenses but no budget, and Home with a budget but no expenses: not drawn.
- The `.dc.html` files need `support.js` and a stylesheet that were not in the download,
  so they do not display properly in a browser. Read them as text. The token values
  are in `src/shared/theme/theme.js`.
