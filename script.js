// ═══════════════════════════════════════
//  I18N — Translation dictionary
// ═══════════════════════════════════════
const I18N = {
  'zh-Hant': {
    foodBudgetLabel: '本週可花費上限', perWeekAvailable: '每週可用',
    derivedFromIncome: '由收入自動計算',
    spentThisWeek: '本週已花', foodTotal: '全部支出合計',
    remainOver: '剩餘/超支', stillAvailable: '還可以花', overspentLabel: '⚠️ 已超支',
    carryoverPositive: '💰 已加入上週結餘', carryoverNegative: '⚠️ 已扣除上週超支',
    budgetUsage: '本週花費使用率',
    categoryBreakdown: '本週各分類花費', weekGrandTotal: '本週總支出（全部類別）',
    spendingLimitLabel: '本週可花費上限', savingsTargetLabel: '🐷 每週儲蓄目標',
    weeklyBudgetLabel: '可花費上限',
    overspendAlert: '⚠️ 本週花費已超支！請留意支出。',
    tabWeek: '本週記帳', tabMonth: '月度總覽', tabBills: '收入與支出', tabGoals: '儲蓄目標',
    addExpense: '新增支出',
    descPlaceholder: '項目說明', amtPlaceholder: '$0',
    dateHint: '格式：DD/MM/YYYY（澳洲格式）',
    catFood: '🛒 伙食', catTransport: '🚗 交通', catKids: '🧸 小孩', catHealth: '💊 醫療', catMisc: '📦 其他',
    addEntryBtn: '＋ 記帳', updateEntryBtn: '✓ 更新', cancelEditBtn: '取消編輯', editExpenseTitle: '編輯支出',
    weekDetail: '本週明細', noEntries: '本週還沒有記帳記錄 🌟',
    extraDepositTitle: '💵 本週額外進帳',
    extraDepositNote: '入帳後填實際金額，可選平攤兩週、以及進可花費或進儲蓄',
    extraDepositDescPlaceholder: '進帳來源',
    noExtraDeposit: '本週尚未有額外進帳',
    varExpenseTitle: '📋 本週浮動固定支出',
    varExpenseNote: '每週都有但金額會變（如幼兒園），先扣掉再算可花費上限',
    varExpenseDescPlaceholder: '支出項目',
    varExpenseRow: '浮動固定支出',
    noVarExpense: '本週尚未有浮動固定支出',
    spreadLabel: '平攤兩週',
    flowSpend: '進可花費', flowSave: '進儲蓄',
    monthlyOverview: '月度週別總覽',
    weeklyIncomeTotal: '週收入合計',
    fixedExpenseItems: '🏷️ 固定支出項目', tapToEdit: '點擊可編輯', addBillBtn: '＋ 新增固定支出',
    incomeSourcesTitle: '💰 收入來源', addIncomeSourceBtn: '＋ 新增收入來源',
    incomeSourceNamePlaceholder: '收入名稱',
    confirmDeleteIncome: '確認刪除此收入來源？',
    budgetCalc: '📊 預算試算', weeklyIncomeRow: '週收入', spendableExtraLabel: '本週額外進帳（進可花費）', fixedExpenseWeekly: '固定支出（週均）',
    disposableBalance: '可支配餘額', foodBudgetWeekly: '🐷 每週儲蓄目標',
    suggestedSavings: '🐷 建議每週存款', monthlySavingsGoal: '💰 月存款目標（×4.3）',
    perWeek: '/週', confirmDeleteBill: '確認刪除此固定支出項目？', confirmDeleteEntry: '確認刪除此筆記錄？',
    cancelBtn: '取消', confirmBtn: '刪除', okBtn: '知道了',
    dataMenuTitle: '資料備份與還原', dataMenuNote: '匯出會下載一個含全部資料的 JSON 檔；匯入會用該檔覆蓋現有資料。建議定期備份，以免清除瀏覽器資料或換裝置時遺失。',
    exportBtn: '匯出備份檔', importBtn: '匯入備份檔',
    importConfirm: '匯入將覆蓋目前所有資料，確定繼續？', importInvalid: '檔案格式不正確，無法匯入。',
    newVersionAvailable: '🎉 有新版本可用', updateNowBtn: '立即更新',
    storageUnavailableWarning: '⚠️ 瀏覽器儲存空間無法寫入，資料目前沒有被儲存！請立即匯出備份，並檢查是否為無痕模式或儲存空間已滿。',
    storageWarningDismiss: '我知道了',
    backupReminderText: '💾 好一段時間沒有匯出備份了，建議定期備份以避免清除瀏覽器資料或換裝置時遺失',
    backupReminderBtn: '知道了，稍後提醒',
    // Savings Goals
    totalSaved: '累積已存', autoWeeklySavings: '每週自動存款',
    thisWeekVarIncome: '本週浮動收入（已存）', thisWeekSaved: '本週實際存入',
    addGoalBtn: '＋ 新增儲蓄目標', noGoals: '還沒有設定儲蓄目標 🐷',
    goalTarget: '目標金額', goalSavedSoFar: '目前已存', goalAutoSaved: '自動累積',
    stillNeeded: '距離目標還差', goalComplete: '目標達成！',
    weeksToGo: '週可達成', monthsToGo: '個月可達成', yearsToGo: '年可達成',
    setWeeklyBudgetFirst: '先設定固定支出以估算速度',
    autoAccumulateLabel: '自動累積實際存款', autoAccumulateSub: '每週儲蓄目標＋沒花完的結餘（同時只能有一個目標開啟，開啟這個會自動關閉其他）',
    goalNamePlaceholder: '目標名稱',
    confirmDeleteGoal: '確認刪除此儲蓄目標？',
    depositSavingsLabel: '💰 存入儲蓄', alreadySweptNote: '💰 本週已存入儲蓄',
    confirmDepositBtn: '確認存入',
    invalidDepositAmt: '請輸入大於 0 的金額', depositExceedsAvailable: '金額不可超過目前剩餘',
    savingsAdjustmentLabel: '⚖️ 手動校正', savingsAdjustmentNote: '銀行餘額對不起來時，可以在這裡輸入正負金額微調，不用補記每一筆沒追蹤到的支出',
    confirmAdjustmentBtn: '確認校正',
    // Net worth (Assets & Liabilities)
    tabNetworth: '資產負債',
    totalAssets: '總資產', totalLiabilities: '總負債', netWorthLabel: '實際身家',
    nwNote: '資產 − 負債 = 實際身家（淨值）',
    assetsTitle: '💚 資產', liabilitiesTitle: '❤️ 負債',
    addAssetBtn: '＋ 新增資產', addLiabilityBtn: '＋ 新增負債',
    assetNamePlaceholder: '資產名稱',
    liabilityNamePlaceholder: '負債名稱',
    confirmDeleteAsset: '確認刪除此資產項目？',
    confirmDeleteLiability: '確認刪除此負債項目？',
    noAssets: '尚未新增資產項目', noLiabilities: '尚未新增負債項目',
    nwLastUpdated: '最後更新',
    fillAmtDate: '請填寫金額與日期', billNamePlaceholder: '支出名稱', amtOnlyPlaceholder: '$0',
    amountTooLarge: '金額似乎太大了，請確認輸入是否正確',
    noDescription: '（無說明）', noData: '暫無資料',
    thisWeek: '本週', weeksAgo: '週前', weeksLater: '週後',
    allExpense: '全部支出', foodColon: '伙食', overspendShort: '超支', remainShort: '剩',
    freqWeekly: '每週', freqFortnightly: '每兩週', freqMonthly: '每月',
    freqBimonthly: '每兩個月', freqQuarterly: '每季', freqYearly: '每年',
    langLabel: 'EN', themeLight: '☀️', themeDark: '🌙',
    logoText1: '記', logoText2: '帳', logoText3: '本',
  },
  'en': {
    foodBudgetLabel: 'Spending Limit', perWeekAvailable: 'per week',
    derivedFromIncome: 'calculated from income',
    spentThisWeek: 'Spent This Week', foodTotal: 'all spending',
    remainOver: 'Remain/Over', stillAvailable: 'still available', overspentLabel: '⚠️ Overspent',
    carryoverPositive: '💰 Includes carryover from last week', carryoverNegative: '⚠️ Deducted overspend from last week',
    budgetUsage: 'Weekly Spending Usage',
    categoryBreakdown: "This Week's Spending by Category", weekGrandTotal: 'Total Spent This Week (All Categories)',
    spendingLimitLabel: 'Spending Limit This Week', savingsTargetLabel: '🐷 Weekly Savings Target',
    weeklyBudgetLabel: 'Spending Limit',
    overspendAlert: "⚠️ You've exceeded your spending limit this week!",
    tabWeek: 'This Week', tabMonth: 'Monthly Overview', tabBills: 'Income & Expenses', tabGoals: 'Savings Goals',
    addExpense: 'Add Expense',
    descPlaceholder: 'Item description', amtPlaceholder: '$0',
    dateHint: 'Format: DD/MM/YYYY (Australian)',
    catFood: '🛒 Food', catTransport: '🚗 Transport', catKids: '🧸 Kids', catHealth: '💊 Health', catMisc: '📦 Other',
    addEntryBtn: '＋ Add', updateEntryBtn: '✓ Update', cancelEditBtn: 'Cancel edit', editExpenseTitle: 'Edit Expense',
    weekDetail: 'This Week\'s Details', noEntries: 'No entries yet this week 🌟',
    extraDepositTitle: '💵 Extra Money In This Week',
    extraDepositNote: 'Enter actual amount received. Choose to spread over 2 weeks, and whether it goes to spending or savings.',
    extraDepositDescPlaceholder: 'Deposit source',
    noExtraDeposit: 'No extra money recorded this week',
    varExpenseTitle: '📋 Variable Fixed Expenses',
    varExpenseNote: 'Recurring but fluctuating (e.g. childcare) — deducted before the spending limit',
    varExpenseDescPlaceholder: 'Expense item',
    varExpenseRow: 'Variable Fixed Expenses',
    noVarExpense: 'No variable fixed expenses this week',
    spreadLabel: 'Spread over 2 weeks',
    flowSpend: 'To spending', flowSave: 'To savings',
    monthlyOverview: 'Weekly Overview (Last 5 Weeks)',
    weeklyIncomeTotal: 'Total Weekly Income',
    fixedExpenseItems: '🏷️ Fixed Expense Items', tapToEdit: 'Tap to edit', addBillBtn: '＋ Add Fixed Expense',
    incomeSourcesTitle: '💰 Income Sources', addIncomeSourceBtn: '＋ Add Income Source',
    incomeSourceNamePlaceholder: 'Income name',
    confirmDeleteIncome: 'Delete this income source?',
    budgetCalc: '📊 Budget Breakdown', weeklyIncomeRow: 'Weekly Income', spendableExtraLabel: 'Extra In (to spending)', fixedExpenseWeekly: 'Fixed Expenses (weekly avg)',
    disposableBalance: 'Disposable Balance', foodBudgetWeekly: '🐷 Weekly Savings Target',
    suggestedSavings: '🐷 Suggested Weekly Savings', monthlySavingsGoal: '💰 Monthly Savings Goal (×4.3)',
    perWeek: '/wk', confirmDeleteBill: 'Delete this fixed expense item?', confirmDeleteEntry: 'Delete this entry?',
    cancelBtn: 'Cancel', confirmBtn: 'Delete', okBtn: 'OK',
    dataMenuTitle: 'Backup & Restore', dataMenuNote: 'Export downloads a JSON file with all your data. Import overwrites current data with that file. Back up regularly so you don\'t lose data when clearing your browser or switching devices.',
    exportBtn: 'Export backup', importBtn: 'Import backup',
    importConfirm: 'Importing will overwrite all current data. Continue?', importInvalid: 'Invalid file format — cannot import.',
    newVersionAvailable: '🎉 New version available', updateNowBtn: 'Update Now',
    storageUnavailableWarning: '⚠️ Your browser can\'t save data right now — nothing is being stored! Export a backup immediately and check whether you\'re in private browsing or out of storage space.',
    storageWarningDismiss: 'Got it',
    backupReminderText: '💾 It\'s been a while since your last backup — export regularly so you don\'t lose data when clearing your browser or switching devices',
    backupReminderBtn: 'Got it, remind me later',
    // Savings Goals
    totalSaved: 'Total Saved', autoWeeklySavings: 'Weekly Auto-Save',
    thisWeekVarIncome: 'Variable Income This Week (saved)', thisWeekSaved: 'Saved This Week',
    addGoalBtn: '＋ Add Savings Goal', noGoals: 'No savings goals yet 🐷',
    goalTarget: 'Target Amount', goalSavedSoFar: 'Saved So Far', goalAutoSaved: 'Auto-accumulated',
    stillNeeded: 'Still needed', goalComplete: 'Goal reached!',
    weeksToGo: 'weeks to go', monthsToGo: 'months to go', yearsToGo: 'years to go',
    setWeeklyBudgetFirst: 'Set fixed expenses to estimate timeline',
    autoAccumulateLabel: 'Auto-accumulate actual savings', autoAccumulateSub: 'Weekly target + whatever you didn\'t spend (only one goal can be on at a time — turning this on turns the others off)',
    goalNamePlaceholder: 'Goal name',
    confirmDeleteGoal: 'Delete this savings goal?',
    depositSavingsLabel: '💰 Deposit to savings', alreadySweptNote: '💰 Already deposited to savings this week',
    confirmDepositBtn: 'Confirm deposit',
    invalidDepositAmt: 'Enter an amount greater than 0', depositExceedsAvailable: 'Amount can\'t exceed the current remaining balance',
    savingsAdjustmentLabel: '⚖️ Manual adjustment', savingsAdjustmentNote: 'If the total doesn\'t match your bank balance, nudge it here with a +/- amount instead of logging every untracked transaction',
    confirmAdjustmentBtn: 'Confirm adjustment',
    // Net worth (Assets & Liabilities)
    tabNetworth: 'Net Worth',
    totalAssets: 'Total Assets', totalLiabilities: 'Total Liabilities', netWorthLabel: 'Net Worth',
    nwNote: 'Assets − Liabilities = Net Worth',
    assetsTitle: '💚 Assets', liabilitiesTitle: '❤️ Liabilities',
    addAssetBtn: '＋ Add Asset', addLiabilityBtn: '＋ Add Liability',
    assetNamePlaceholder: 'Asset name',
    liabilityNamePlaceholder: 'Liability name',
    confirmDeleteAsset: 'Delete this asset?',
    confirmDeleteLiability: 'Delete this liability?',
    noAssets: 'No assets added yet', noLiabilities: 'No liabilities added yet',
    nwLastUpdated: 'Last updated',
    fillAmtDate: 'Please fill in amount and date', billNamePlaceholder: 'Expense name', amtOnlyPlaceholder: '$0',
    amountTooLarge: 'That amount looks too large — please double check',
    noDescription: '(no description)', noData: 'No data yet',
    thisWeek: 'This week', weeksAgo: 'wk ago', weeksLater: 'wk later',
    allExpense: 'Total spent', foodColon: 'Food', overspendShort: 'over by', remainShort: 'left',
    freqWeekly: 'Weekly', freqFortnightly: 'Fortnightly', freqMonthly: 'Monthly',
    freqBimonthly: 'Bi-monthly', freqQuarterly: 'Quarterly', freqYearly: 'Yearly',
    langLabel: '中', themeLight: '☀️', themeDark: '🌙',
    logoText1: 'Budget', logoText2: '', logoText3: 'Planner',
  }
};

let currentLang = 'zh-Hant';
let currentTheme = 'light';

function t(key) {
  const dict = I18N[currentLang];
  if (dict && Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
  if (Object.prototype.hasOwnProperty.call(I18N['zh-Hant'], key)) return I18N['zh-Hant'][key];
  return key;
}

// ── Safe localStorage wrapper ──
// storageAvailable starts true and is flipped to false the moment ANY read/write fails (quota
// exceeded, private browsing, storage disabled, etc.) — not just at load. Every failure also
// triggers a visible banner (see showStorageWarningBanner below) so the user finds out their data
// isn't being saved immediately, instead of silently losing it until they notice data missing
// after a reload.
let storageAvailable = true;
function safeGet(key, fallback) {
  try { const v = localStorage.getItem(key); return v === null ? fallback : v; }
  catch (e) { markStorageUnavailable(); return fallback; }
}
function safeSet(key, value) {
  try { localStorage.setItem(key, value); }
  catch (e) { markStorageUnavailable(); }
}
function markStorageUnavailable() {
  storageAvailable = false;
  if (typeof showStorageWarningBanner === 'function') showStorageWarningBanner();
}

// Escape user-entered text before inserting into innerHTML (description, bill names, etc.)
// Prevents e.g. a description like "<img src=x onerror=alert(1)>" from executing as HTML.
function escapeHtml(str) {
  if (str == null) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Shared accessibility wiring for the custom dialogs below (they replace native alert/confirm,
// which can't be styled, but native dialogs come with focus handling, Escape-to-close and
// screen-reader semantics for free — this restores those: role/aria-modal so assistive tech
// announces it as a dialog, focus moved onto it on open and restored to whatever had focus before
// on close, Tab/Shift+Tab kept cycling within the dialog's own buttons instead of escaping to the
// page behind it, and Escape triggers the same thing clicking outside does.
function trapDialogFocus(box, onEscape) {
  const previouslyFocused = document.activeElement;
  const focusables = () => Array.from(box.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'));
  const first = focusables()[0];
  if (first) first.focus();
  function keyHandler(e) {
    if (e.key === 'Escape') { e.preventDefault(); onEscape(); return; }
    if (e.key !== 'Tab') return;
    const els = focusables();
    if (!els.length) return;
    const firstEl = els[0], lastEl = els[els.length-1];
    if (e.shiftKey && document.activeElement === firstEl) { e.preventDefault(); lastEl.focus(); }
    else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); firstEl.focus(); }
  }
  document.addEventListener('keydown', keyHandler);
  return () => {
    document.removeEventListener('keydown', keyHandler);
    if (previouslyFocused && typeof previouslyFocused.focus === 'function') previouslyFocused.focus();
  };
}

// Custom themed alert — single-button version, replaces native alert()
function alertDialog(message) {
  return new Promise(resolve => {
    document.querySelectorAll('.confirm-overlay').forEach(el => el.remove());
    const overlay = document.createElement('div');
    overlay.className = 'confirm-overlay';
    overlay.innerHTML = `
      <div class="confirm-box" role="alertdialog" aria-modal="true" aria-labelledby="dialog-message-text">
        <div class="confirm-message" id="dialog-message-text"></div>
        <div class="confirm-actions">
          <button class="confirm-btn confirm-btn-danger" data-action="ok" style="flex:1"></button>
        </div>
      </div>`;
    overlay.querySelector('.confirm-message').textContent = message;
    overlay.querySelector('[data-action="ok"]').textContent = t('okBtn');
    document.body.appendChild(overlay); // append before trapping focus — focus() is a no-op on a detached element
    const untrap = trapDialogFocus(overlay.querySelector('.confirm-box'), cleanup);
    function cleanup() { untrap(); overlay.remove(); resolve(); }
    overlay.querySelector('[data-action="ok"]').onclick = cleanup;
    overlay.onclick = (e) => { if (e.target === overlay) cleanup(); };
  });
}

// Custom themed confirm dialog — replaces native confirm() which can't be styled
// and looks jarring on mobile. Usage: confirmDialog(message).then(ok => { if (ok) ... })
function confirmDialog(message) {
  return new Promise(resolve => {
    document.querySelectorAll('.confirm-overlay').forEach(el => el.remove());
    const overlay = document.createElement('div');
    overlay.className = 'confirm-overlay';
    overlay.innerHTML = `
      <div class="confirm-box" role="dialog" aria-modal="true" aria-labelledby="dialog-message-text">
        <div class="confirm-message" id="dialog-message-text"></div>
        <div class="confirm-actions">
          <button class="confirm-btn confirm-btn-cancel" data-action="cancel"></button>
          <button class="confirm-btn confirm-btn-danger" data-action="ok"></button>
        </div>
      </div>`;
    overlay.querySelector('.confirm-message').textContent = message;
    overlay.querySelector('[data-action="cancel"]').textContent = t('cancelBtn');
    overlay.querySelector('[data-action="ok"]').textContent = t('confirmBtn');

    document.body.appendChild(overlay); // append before trapping focus — focus() is a no-op on a detached element
    const untrap = trapDialogFocus(overlay.querySelector('.confirm-box'), () => cleanup(false));
    function cleanup(result) { untrap(); overlay.remove(); resolve(result); }
    overlay.querySelector('[data-action="cancel"]').onclick = () => cleanup(false);
    overlay.querySelector('[data-action="ok"]').onclick = () => cleanup(true);
    overlay.onclick = (e) => { if (e.target === overlay) cleanup(false); }; // click outside = cancel
  });
}

// ── Data ──
const CAT_COLORS = { food:'#ff6b9d', transport:'#9b7bff', kids:'#ffa552', health:'#3ecf9b', misc:'#a393a8' };

function catName(cat) {
  const map = { food:'catFood', transport:'catTransport', kids:'catKids', health:'catHealth', misc:'catMisc' };
  return t(map[cat] || 'catMisc');
}

const FREQ_OPTIONS = [
  { value:'weekly',      i18n:'freqWeekly',      divisor:1 },
  { value:'fortnightly', i18n:'freqFortnightly', divisor:2 },
  { value:'monthly',     i18n:'freqMonthly',     divisor:4.33 },
  { value:'bimonthly',   i18n:'freqBimonthly',   divisor:8.67 },
  { value:'quarterly',   i18n:'freqQuarterly',   divisor:13 },
  { value:'yearly',      i18n:'freqYearly',      divisor:52 },
];

const EMOJI_LIST = ['🏠','💡','🌐','📱','🛡️','🧒','🍼','🚗','💊','🐾','📦','🎓','🏋️','☕','🎵','📺','🔧','✂️','🧹','💈'];

// ── Shared emoji picker ──
// One implementation for every card type. Handles positioning, viewport clamping,
// outside-click dismissal. Caller supplies the emoji set and an onPick(emoji) callback.
function openEmojiPicker(spanEl, emojiSet, onPick) {
  document.querySelectorAll('.emoji-options').forEach(el => el.remove());
  const picker = document.createElement('div');
  picker.className = 'emoji-options';
  const rect = spanEl.getBoundingClientRect();
  let top = rect.bottom + 6, left = rect.left;
  const pw = 260, ph = 160;
  if (left + pw > window.innerWidth) left = window.innerWidth - pw - 8;
  if (left < 8) left = 8;
  if (top + ph > window.innerHeight) top = rect.top - ph - 6;
  picker.style.cssText = `top:${top}px;left:${left}px`;
  emojiSet.forEach(em => {
    const s = document.createElement('span');
    s.textContent = em;
    s.onclick = e => { e.stopPropagation(); onPick(em); picker.remove(); };
    picker.appendChild(s);
  });
  document.body.appendChild(picker);
  setTimeout(() => document.addEventListener('click', () => picker.remove(), { once:true }), 50);
}

const INCOME_EMOJIS    = ['💼','🏛️','💻','🎨','✂️','💆','🚗','📦','🎓','🏥','🎵','💰','🌿','📱','🔧','✈️','🏋️','☕','📺','🛒'];
const GOAL_EMOJIS      = ['🏠','🚗','✈️','👶','📱','💻','🎓','💍','🏖️','🏥','🏋️','🎵','🛋️','🧳','💰','🐣','🌿','🏦','⛵','🎯'];

const DEFAULT_BILLS = [];

const DEFAULT_INCOME_SOURCES = [];

const DEFAULT_SETTINGS = { savingsTarget:0, bills:DEFAULT_BILLS, incomeSources:DEFAULT_INCOME_SOURCES, savingsAdjustment:0 };

let currentWeekOffset = 0;
let editingEntryId = null; // non-null while the add-box form is editing an existing entry instead of adding a new one
let entries  = [];
let settings = JSON.parse(JSON.stringify(DEFAULT_SETTINGS));

try {
  entries = JSON.parse(safeGet('budget_entries', '[]'));
  if (!Array.isArray(entries)) entries = [];
} catch (e) { entries = []; }

// ── Week-keyed index over `entries` ──
// getCarryoverBalance()/getAutoAccumulatedSavings() call getWeekEntries() once per week for up to
// ~104-208 weeks on every render; without this, each of those calls did a full linear scan of the
// ENTIRE entries array (O(weeks × entries)) — fine for a few months of data, but it scales badly
// as years of history pile up. Rebuilt whenever `entries` is mutated (the two mutation sites,
// addEntry()/deleteEntry(), both go through saveEntries() below), so it's always in sync.
let entriesByWeekKey = {};
function rebuildEntriesIndex() {
  entriesByWeekKey = {};
  entries.forEach(e => {
    const d = new Date(e.date + 'T00:00:00');
    if (isNaN(d)) return; // corrupted date from a bad import — simply excluded from the index, as it would never match any week's range anyway
    const monday = new Date(d);
    monday.setDate(d.getDate() - ((d.getDay()+6)%7));
    const wk = toLocalDateStr(monday);
    (entriesByWeekKey[wk] = entriesByWeekKey[wk] || []).push(e);
  });
}
rebuildEntriesIndex();

try {
  const stored = JSON.parse(safeGet('budget_settings', 'null'));
  if (stored && typeof stored === 'object' && Array.isArray(stored.bills)) {
    settings = stored;
    // Migrate legacy salary/subsidy to incomeSources if upgrading from old version
    if (!Array.isArray(settings.incomeSources)) {
      settings.incomeSources = JSON.parse(JSON.stringify(DEFAULT_INCOME_SOURCES));
      if (stored.salary) settings.incomeSources[0].amt = stored.salary;
    }
    // Migrate: remove the old default fixed "政府補助" card (untouched default only)
    // since subsidy is now entered per-week with actual amounts
    settings.incomeSources = settings.incomeSources.filter(s =>
      !(s.id === 'i2' && s.name === '政府補助' && s.freq === 'fortnightly'));
    // Migrate old foodBudget → savingsTarget
    if (settings.savingsTarget === undefined && stored.foodBudget !== undefined) {
      settings.savingsTarget = stored.foodBudget;
    }
    if (settings.savingsTarget === undefined) settings.savingsTarget = 150;
    // Manual one-off calibration so the accumulated-savings total can be nudged to match real
    // life (untracked cash spending, a bill paid as a lump sum instead of the amortized weekly
    // reservation, etc.) without having to hunt down and log every missing entry.
    if (typeof settings.savingsAdjustment !== 'number' || isNaN(settings.savingsAdjustment)) {
      settings.savingsAdjustment = 0;
    }
  }
} catch (e) { /* keep defaults */ }

// Mobile numeric keypads (inputmode="decimal"/"numeric") don't offer a minus-sign key on
// Android or iOS, so a plain <input type="number"> can never have a negative value typed into
// it on a phone — the savings-adjustment input needs a separate +/− toggle button instead.
let saAdjSign = (settings.savingsAdjustment || 0) < 0 ? -1 : 1;

// ── Extra deposits (unified system: subsidies + variable income) ──
// Stored per-week: { weekKey: [ {id, desc, amt, spread, toSavings}, ... ] }
//   spread=true   → amount is halved across this week + next week (for fortnightly payments)
//   toSavings=true → flows into savings accumulation (does NOT raise spending limit)
//   toSavings=false→ flows into disposable income (RAISES this week's spending limit)
let extraDeposits = {};
try {
  const stored = JSON.parse(safeGet('budget_extra_deposits', 'null'));
  if (stored && typeof stored === 'object') extraDeposits = stored;
  else {
    // One-time migration from the old separate subsidies + varIncomes stores.
    // Runs only when budget_extra_deposits doesn't yet exist; result is saved below
    // so the legacy keys are never read again on subsequent loads.
    const oldSub = JSON.parse(safeGet('budget_subsidies', '{}')) || {};
    const oldVar = JSON.parse(safeGet('budget_var_incomes', '{}')) || {};
    for (const wk in oldSub) {
      if (oldSub[wk] > 0) {
        if (!extraDeposits[wk]) extraDeposits[wk] = [];
        extraDeposits[wk].push({ id:'m'+Math.random().toString(36).slice(2,7), desc:'政府補助', amt:oldSub[wk], spread:true, toSavings:false });
      }
    }
    for (const wk in oldVar) {
      (oldVar[wk]||[]).forEach(v => {
        if (!extraDeposits[wk]) extraDeposits[wk] = [];
        extraDeposits[wk].push({ id:'m'+Math.random().toString(36).slice(2,7), desc:v.desc||'', amt:v.amt||0, spread:false, toSavings:true });
      });
    }
    // Persist the migrated result immediately, then drop the legacy keys.
    if (Object.keys(extraDeposits).length > 0) {
      safeSet('budget_extra_deposits', JSON.stringify(extraDeposits));
      try { localStorage.removeItem('budget_subsidies'); localStorage.removeItem('budget_var_incomes'); } catch (e) {}
    }
  }
} catch (e) { extraDeposits = {}; }
if (repairWeekKeys(extraDeposits)) safeSet('budget_extra_deposits', JSON.stringify(extraDeposits));
function saveExtraDeposits() { safeSet('budget_extra_deposits', JSON.stringify(extraDeposits)); }
// Local calendar date as YYYY-MM-DD. NOT the same as d.toISOString().slice(0,10), which converts
// to UTC first — for any timezone ahead of UTC (e.g. Australia) that silently rolls back to the
// PREVIOUS calendar day. Week keys and the date input must use the browser's own local day.
function toLocalDateStr(d) {
  const y = d.getFullYear(), m = String(d.getMonth()+1).padStart(2,'0'), day = String(d.getDate()).padStart(2,'0');
  return `${y}-${m}-${day}`;
}
function weekKey(offset) {
  const { monday } = getWeekDates(offset);
  return toLocalDateStr(monday);
}
function getExtraDepositsForWeek(offset) { return extraDeposits[weekKey(offset)] || []; }

// One-time repair for a past bug: weekKey() used to build its key via Date#toISOString(), which
// rolled every Monday back to the preceding Sunday for anyone in a timezone ahead of UTC. Any key
// here that lands on a Sunday is leftover mis-keyed data from that bug — shift it onto the Monday
// it was actually meant for. (A key that already IS a genuine Monday is untouched.)
function repairWeekKeys(dict) {
  let changed = false;
  Object.keys(dict).forEach(key => {
    const d = new Date(key + 'T00:00:00');
    if (isNaN(d) || d.getDay() !== 0) return; // only Sundays are suspect
    const fixed = new Date(d); fixed.setDate(fixed.getDate() + 1);
    const newKey = toLocalDateStr(fixed);
    if (Array.isArray(dict[key])) {
      dict[newKey] = (dict[newKey] || []).concat(dict[key]);
    } else if (dict[newKey] === undefined) {
      dict[newKey] = dict[key];
    }
    delete dict[key];
    changed = true;
  });
  return changed;
}

// ── Unified fortnightly-spread contribution ──
// Given a list-getter (offset → items[]), returns the amount contributing to a given week,
// applying the "spread over 2 weeks" rule in ONE place:
//   • non-spread item → full amount in its own week
//   • spread item     → half in its own week + half in the following week
// `filterFn` optionally excludes items (e.g. deposits flagged toSavings).
function spreadContribution(getItems, offset, filterFn) {
  let total = 0;
  getItems(offset).forEach(it => {
    if (filterFn && !filterFn(it)) return;
    total += it.spread ? (it.amt||0)/2 : (it.amt||0);
  });
  getItems(offset - 1).forEach(it => {
    if (filterFn && !filterFn(it)) return;
    if (it.spread) total += (it.amt||0)/2;
  });
  return total;
}

// Amount from extra deposits that flows into THIS week's SPENDING LIMIT (excludes savings-flagged).
function getSpendableExtraForWeek(offset) {
  return spreadContribution(getExtraDepositsForWeek, offset, d => !d.toSavings);
}

// Total extra deposits flagged as savings, across ALL weeks (for savings accumulation)
function getAllSavingsDeposits() {
  return Object.values(extraDeposits).flat()
    .filter(d => d.toSavings)
    .reduce((s,d) => s + (d.amt||0), 0);
}

// ── Variable fixed expenses (recurring but fluctuating: childcare, etc.) ──
// Stored per-week: { weekKey: [ {id, desc, amt, spread}, ... ] }
// These are OBLIGATIONS deducted BEFORE the spending limit (like fixed bills, but the amount varies).
//   spread=true → amount halved across this week + next week (for fortnightly billing)
// No toSavings flag — an expense is always a deduction.
let varExpenses = {};
try {
  const stored = JSON.parse(safeGet('budget_var_expenses', 'null'));
  if (stored && typeof stored === 'object') varExpenses = stored;
} catch (e) { varExpenses = {}; }
if (repairWeekKeys(varExpenses)) safeSet('budget_var_expenses', JSON.stringify(varExpenses));
function saveVarExpenses() { safeSet('budget_var_expenses', JSON.stringify(varExpenses)); }
function getVarExpensesForWeek(offset) { return varExpenses[weekKey(offset)] || []; }

// Amount of variable fixed expenses that reduces THIS week's spending limit (uses the same spread rule).
function getVarExpenseForWeek(offset) {
  return spreadContribution(getVarExpensesForWeek, offset);
}

// ── Historical week snapshots ──
// A past week's spending limit must NOT change retroactively when income, fixed expenses,
// or the savings target are edited later (e.g. a raise today shouldn't rewrite what you could
// afford 3 weeks ago). The first time a past week's limit is computed, it's frozen here; every
// later computation for that same week reads the frozen value instead of recalculating from
// the (possibly since-changed) live settings.
let weekSnapshots = {};
try {
  const storedSnap = JSON.parse(safeGet('budget_week_snapshots', 'null'));
  if (storedSnap && typeof storedSnap === 'object') weekSnapshots = storedSnap;
} catch (e) { weekSnapshots = {}; }
if (repairWeekKeys(weekSnapshots)) safeSet('budget_week_snapshots', JSON.stringify(weekSnapshots));
function saveWeekSnapshots() { safeSet('budget_week_snapshots', JSON.stringify(weekSnapshots)); }

// What settings.savingsTarget actually was the moment each past week got frozen above — needed
// because getAutoAccumulatedSavings() counts "reserved target + leftover" per week, and that
// reserved amount must be the HISTORICAL target too, not today's, or raising/lowering the target
// later would retroactively inflate/deflate every already-frozen week's contribution to the total.
let weekTargets = {};
try {
  const storedTargets = JSON.parse(safeGet('budget_week_targets', 'null'));
  if (storedTargets && typeof storedTargets === 'object') weekTargets = storedTargets;
} catch (e) { weekTargets = {}; }
if (repairWeekKeys(weekTargets)) safeSet('budget_week_targets', JSON.stringify(weekTargets));
function saveWeekTargets() { safeSet('budget_week_targets', JSON.stringify(weekTargets)); }

// ── Manually-confirmed savings sweeps ──
// { weekKey: cumulativeAmountSwept } — how much of a given week's remaining balance the user
// has explicitly confirmed depositing into savings (see confirmSurplusDeposit). Read by
// getCarryoverBalance/getSweptAmountForWeek to keep swept money from also being offered as
// spendable in later weeks.
let weekSweeps = {};
try {
  const storedSweeps = JSON.parse(safeGet('budget_week_sweeps', 'null'));
  if (storedSweeps && typeof storedSweeps === 'object') weekSweeps = storedSweeps;
} catch (e) { weekSweeps = {}; }
if (repairWeekKeys(weekSweeps)) safeSet('budget_week_sweeps', JSON.stringify(weekSweeps));
function saveWeekSweeps() { safeSet('budget_week_sweeps', JSON.stringify(weekSweeps)); }

let billIdCounter = 0;
settings.bills.forEach((b) => { if (!b.id) { billIdCounter++; b.id = 'b_'+Date.now()+'_'+billIdCounter; } });
settings.incomeSources.forEach((s,i) => { if (!s.id) s.id = 'i_'+Date.now()+'_'+i; });

// ── Savings Goals data ──
let goals = [];
try {
  const storedGoals = JSON.parse(safeGet('budget_goals', '[]'));
  if (Array.isArray(storedGoals)) goals = storedGoals;
} catch (e) { goals = []; }
// Only one goal can auto-accumulate at a time: autoAccumulate ties a goal's "saved" figure to the
// SAME SINGLE accumulated-savings pool (getAutoAccumulatedSavings()), not a value that can be
// split or duplicated — two goals both flagged true would each separately show the ENTIRE pool as
// their own progress, double-counting the same money. Normalize on load in case data predates this
// rule (e.g. an older export, or a bug) left more than one goal flagged.
(function enforceSingleAutoAccumulateGoal() {
  let seenOne = false;
  goals.forEach(g => {
    if (!g.autoAccumulate) return;
    if (seenOne) g.autoAccumulate = false; else seenOne = true;
  });
})();
function saveGoals() { safeSet('budget_goals', JSON.stringify(goals)); }

// ── Net Worth: Assets & Liabilities ──
const DEFAULT_ASSETS = [];
const DEFAULT_LIABILITIES = [];

let assets = [];
let liabilities = [];
let networthUpdatedAt = null;

try {
  const stored = JSON.parse(safeGet('budget_networth', 'null'));
  if (stored && typeof stored === 'object') {
    assets      = Array.isArray(stored.assets)      ? stored.assets      : JSON.parse(JSON.stringify(DEFAULT_ASSETS));
    liabilities = Array.isArray(stored.liabilities) ? stored.liabilities : JSON.parse(JSON.stringify(DEFAULT_LIABILITIES));
    networthUpdatedAt = stored.updatedAt || null;
  } else {
    assets      = JSON.parse(JSON.stringify(DEFAULT_ASSETS));
    liabilities = JSON.parse(JSON.stringify(DEFAULT_LIABILITIES));
  }
} catch (e) {
  assets      = JSON.parse(JSON.stringify(DEFAULT_ASSETS));
  liabilities = JSON.parse(JSON.stringify(DEFAULT_LIABILITIES));
}

function saveNetworth() {
  networthUpdatedAt = new Date().toISOString();
  safeSet('budget_networth', JSON.stringify({ assets, liabilities, updatedAt: networthUpdatedAt }));
}

const ASSET_EMOJIS = ['💰','💵','🏠','🚗','📈','💍','🏦','💻','📱','🛋️','✈️','🎓','💎','🌿','⛵'];
const LIABILITY_EMOJIS = ['💳','🏠','🚗','📋','🏥','🎓','💸','📱','🔧','⚖️'];

// (Variable income store removed — unified into extraDeposits above)

// Restore language & theme preference
const savedLang  = safeGet('budget_lang', null);
const savedTheme = safeGet('budget_theme', null);
if (savedLang === 'zh-Hant' || savedLang === 'en') currentLang = savedLang;
if (savedTheme === 'dark' || savedTheme === 'light') currentTheme = savedTheme;

// ── Calc helpers ──
// All income sources are now unified in settings.incomeSources (same structure as bills)
function weeklyIncome() {
  return settings.incomeSources.reduce((s,src) => {
    const f = FREQ_OPTIONS.find(o=>o.value===src.freq)||FREQ_OPTIONS[2];
    return s + src.amt / f.divisor;
  }, 0);
}
function weeklyBills() {
  return settings.bills.reduce((s,b) => {
    const f = FREQ_OPTIONS.find(o=>o.value===b.freq)||FREQ_OPTIONS[2];
    return s + b.amt/f.divisor;
  }, 0);
}
// The spending limit is DERIVED, not set manually:
// spendingLimit = stable income + spendable extra deposits this week - fixed expenses - savings target
// Extra deposits flagged toSavings=false raise the limit; spread deposits contribute half this week + half next.
function computeLiveSpendingLimit(offset) {
  return Math.max(0, weeklyIncome() + getSpendableExtraForWeek(offset) - weeklyBills() - getVarExpenseForWeek(offset) - settings.savingsTarget);
}
// Past weeks (offset < 0, based on real today — not navigation) are frozen the first time
// they're computed, so later edits to income/bills/savings target can't rewrite them.
// The current/future week always reflects the live settings.
function weeklySpendingLimit(offset) {
  const off = (offset === undefined) ? currentWeekOffset : offset;
  if (off < 0) {
    const wk = weekKey(off);
    if (weekSnapshots[wk] === undefined) {
      weekSnapshots[wk] = computeLiveSpendingLimit(off);
      saveWeekSnapshots();
    }
    if (weekTargets[wk] === undefined) {
      // NB: for a week that was already frozen before this target-tracking existed, this
      // records today's live target, not necessarily the true historical one — there's no
      // reliable way to reconstruct that after the fact (a past attempt tried deriving it from
      // the frozen limit assuming income/bills hadn't changed since, but that broke the moment
      // either one did, which happens routinely — producing a worse number than this honest
      // fallback). If a target change notably shifted the accumulated total after an update,
      // the fix is a one-time manual correction to budget_week_targets, not more auto-guessing.
      weekTargets[wk] = settings.savingsTarget;
      saveWeekTargets();
    }
    return weekSnapshots[wk];
  }
  return computeLiveSpendingLimit(off);
}
// The savings target that was actually in effect for a given week: frozen for past weeks
// (falls back to today's live value only for weeks frozen before this tracking existed), live
// for the current/future week — mirrors weeklySpendingLimit()'s own freeze/live split.
function getSavingsTargetForWeek(offset) {
  const off = (offset === undefined) ? currentWeekOffset : offset;
  if (off < 0) {
    const wk = weekKey(off);
    return weekTargets[wk] !== undefined ? weekTargets[wk] : settings.savingsTarget;
  }
  return settings.savingsTarget;
}
function fmt(n, showSign) {
  if (isNaN(n)) n = 0;
  if (showSign) return (n < 0 ? '-$' : '$') + Math.abs(n).toFixed(2);
  return '$' + n.toFixed(2);
}

function getWeekDates(offset) {
  const now = new Date();
  const mon = new Date(now);
  mon.setDate(now.getDate() - ((now.getDay()+6)%7) + offset*7);
  mon.setHours(0,0,0,0);
  const sun = new Date(mon); sun.setDate(mon.getDate()+6); sun.setHours(23,59,59,999);
  return { monday:mon, sunday:sun };
}

// Australian date format: DD/MM/YYYY (also used for short displays as D/M)
function fmtDateAU(d) {
  const dd = String(d.getDate()).padStart(2,'0');
  const mm = String(d.getMonth()+1).padStart(2,'0');
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}
function fmtDateShortAU(d) {
  // Short form for week range labels: "16/06 – 22/06"
  const dd = String(d.getDate()).padStart(2,'0');
  const mm = String(d.getMonth()+1).padStart(2,'0');
  return `${dd}/${mm}`;
}
function fmtDateInp(d) { return toLocalDateStr(d); } // yyyy-mm-dd required by <input type=date>

// Keep the custom DD/MM/YYYY display in sync with the native (locale-dependent) date input
function syncDateDisplay() {
  const inp = document.getElementById('inp-date');
  const disp = document.getElementById('date-display');
  if (!inp.value) { disp.textContent = '—'; return; }
  const d = new Date(inp.value + 'T00:00:00');
  disp.textContent = fmtDateAU(d);
}
function isoDisplayAU(iso) {
  // Convert stored yyyy-mm-dd to DD/MM display
  const d = new Date(iso+'T00:00:00');
  return fmtDateShortAU(d);
}

function getWeekEntries(offset) {
  return entriesByWeekKey[weekKey(offset)] || [];
}
function getWeekSpent(offset)  { return getWeekEntries(offset).reduce((s,e)=>s+e.amt,0); } // ALL categories count toward the weekly budget

// ── Carryover (cumulative) budget calculation ──
// Logic: this week's available budget = base weekly budget + carryover from all PRIOR weeks
// where carryover = (budget - spent) accumulated week by week, both directions (over OR under).
// Weeks with NO entries at all are skipped (not counted as "spent $0, carry full budget forward"),
// since a week you forgot to log shouldn't artificially inflate your carryover.
function getEarliestEntryOffset() {
  if (!entries.length) return 0;
  const earliestDate = entries.reduce((min, e) => e.date < min ? e.date : min, entries[0].date);
  const earliest = new Date(earliestDate + 'T00:00:00');
  // Find the Monday of the week containing `earliest` (mirrors getWeekDates' Mon-Sun alignment)
  const earliestMonday = new Date(earliest);
  earliestMonday.setDate(earliest.getDate() - ((earliest.getDay()+6)%7));
  earliestMonday.setHours(0,0,0,0);
  const { monday: thisMonday } = getWeekDates(0);
  // Now both are Mondays, so dividing by exactly 7 days gives an exact integer week count
  const diffWeeks = Math.round((thisMonday - earliestMonday) / (7*24*60*60*1000));
  return -diffWeeks; // negative offset (how many weeks back the earliest entry's week falls)
}

// Carryover is symmetric, same as it's always been: a week's surplus raises next week's
// spending limit, an overspend reduces it.
// includeSweeps (default true) additionally subtracts whatever the user has manually confirmed
// depositing into savings from each week (getSweptAmountForWeek) — used for SPENDING-limit
// purposes (Week/Month tabs, and the sweep box's own availability check) so swept money can't
// also be offered as spendable in later weeks. The Goals tab's "this week saved" figure
// deliberately calls this with includeSweeps=false: sweeping is a savings action, not a real
// expense, so it should reduce what you can still SPEND without making it look like you saved
// less — that surplus was already counted as savings the moment it was left unspent.
function getCarryoverBalance(uptoOffset, includeSweeps = true) {
  // Each week's limit includes THAT week's actual subsidy, so we compute it per-week.
  // Variable income is excluded from carryover — it affects savings, NOT the spending limit.
  const earliestOffset = getEarliestEntryOffset();
  let carryover = 0;
  for (let w = earliestOffset; w < uptoOffset; w++) {
    const weekEntries = getWeekEntries(w);
    if (weekEntries.length === 0) continue;
    const spent = weekEntries.reduce((s,e)=>s+e.amt, 0);
    carryover += weeklySpendingLimit(w) - spent - (includeSweeps ? getSweptAmountForWeek(w) : 0);
  }
  return carryover;
}

// Amount already manually confirmed into savings for a given week (see confirmSurplusDeposit).
function getSweptAmountForWeek(offset) {
  return weekSweeps[weekKey(offset)] || 0;
}

// Manually confirm depositing (some or all of) a week's current remaining balance into savings.
// amount must be > 0 and can't exceed that week's live remain (budget - spent - already swept).
// This does NOT add to the savings total — that surplus is already counted via the normal
// carryover/leftover math regardless of whether it's swept. It only permanently removes the
// swept amount from what's available to spend going forward, so it can't be spent twice.
function confirmSurplusDeposit(offset, amount) {
  const spent    = getWeekSpent(offset);
  const budget   = weeklySpendingLimit(offset) + getCarryoverBalance(offset);
  const alreadySwept = getSweptAmountForWeek(offset);
  const remain   = budget - spent - alreadySwept;
  const amt = Math.min(Math.round((parseFloat(amount) || 0) * 100) / 100, Math.max(0, remain));
  if (amt <= 0) return;
  const key = weekKey(offset);
  weekSweeps[key] = (weekSweeps[key] || 0) + amt;
  saveWeekSweeps();
  renderAll();
}

// Reads the input the user typed in the "存入儲蓄" box and confirms that deposit for the
// currently-viewed week.
function handleConfirmSurplusDeposit() {
  const inp = document.getElementById('sd-inp');
  if (!inp) return;
  const val = parseFloat(inp.value);
  const spent  = getWeekSpent(currentWeekOffset);
  const budget = weeklySpendingLimit(currentWeekOffset) + getCarryoverBalance(currentWeekOffset);
  const alreadySwept = getSweptAmountForWeek(currentWeekOffset);
  const remain = Math.max(0, budget - spent - alreadySwept);
  if (!val || val <= 0) { alertDialog(t('invalidDepositAmt')); return; }
  if (val > remain + 0.001) { alertDialog(t('depositExceedsAvailable')); return; }
  confirmSurplusDeposit(currentWeekOffset, val);
}
function saveSettings() {
  settings.savingsTarget = parseFloat(document.getElementById('savings-target-inp').value) || 0;
  safeSet('budget_settings', JSON.stringify(settings));
}
function saveEntries() { safeSet('budget_entries', JSON.stringify(entries)); rebuildEntriesIndex(); }

// ═══════════════════════════════════════
//  I18N APPLY — updates all static text in DOM
// ═══════════════════════════════════════
function applyTranslations() {
  document.documentElement.lang = currentLang === 'zh-Hant' ? 'zh-Hant' : 'en';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    el.placeholder = t(key);
  });

  // Logo (composed from 3 parts so the highlighted middle word stays styled)
  const logo = document.getElementById('logo-text');
  const p1 = t('logoText1'), p2 = t('logoText2'), p3 = t('logoText3');
  logo.innerHTML = p2 ? `${p1}<span>${p2}</span>${p3}` : `<span>${p1}</span> ${p3}`;

  document.getElementById('lang-label').textContent = currentLang === 'zh-Hant' ? 'EN' : '中';
  document.getElementById('date-hint').textContent = t('dateHint');
  document.getElementById('theme-toggle').textContent = currentTheme === 'dark' ? t('themeLight') : t('themeDark');
}

function toggleLang() {
  currentLang = currentLang === 'zh-Hant' ? 'en' : 'zh-Hant';
  safeSet('budget_lang', currentLang);
  applyTranslations();
  renderAll();
  // Refresh dynamically-generated tab content if currently visible
  if (document.getElementById('tab-bills').style.display !== 'none') renderBillsTab();
  if (document.getElementById('tab-goals').style.display !== 'none') renderGoalsTab();
}

function toggleTheme() {
  currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', currentTheme);
  safeSet('budget_theme', currentTheme);
  document.getElementById('theme-toggle').textContent = currentTheme === 'dark' ? t('themeLight') : t('themeDark');
}

// ── Data backup / restore ──
// All persistent keys the app owns. Keeping this list in one place means export/import
// automatically covers any future data as long as the key is added here.
const DATA_KEYS = [
  'budget_entries', 'budget_settings', 'budget_goals',
  'budget_extra_deposits', 'budget_var_expenses', 'budget_networth',
  'budget_week_snapshots', 'budget_week_sweeps', 'budget_week_targets', 'budget_lang', 'budget_theme'
];

function exportData() {
  const dump = { _app: 'saving-plan', _version: 1, _exportedAt: new Date().toISOString(), data: {} };
  DATA_KEYS.forEach(k => {
    const v = safeGet(k, null);
    if (v !== null) dump.data[k] = v;
  });
  const blob = new Blob([JSON.stringify(dump, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const stamp = new Date().toISOString().slice(0,10);
  a.href = url;
  a.download = `budget-backup-${stamp}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);

  // Record when the user last backed up, so checkBackupReminder() can nudge them if it's been a
  // while — not an app-content key, so deliberately excluded from DATA_KEYS/import.
  safeSet('budget_last_export_at', new Date().toISOString());
  const existingReminder = document.getElementById('backup-reminder-banner');
  if (existingReminder) existingReminder.remove(); // they just backed up — no need to keep nagging
}

// ── Backup reminder ──
// The app has no automatic/scheduled backup — export is a manual button the user has to remember
// to click, and the app's own help text warns data is lost if the browser is cleared or the device
// is switched. Nudge (not nag): only after a real stretch of time with no export, and silenced for
// a week after being dismissed once.
const BACKUP_REMINDER_AFTER_DAYS = 30;
const BACKUP_REMINDER_SNOOZE_DAYS = 7;
function hasMeaningfulData() {
  return entries.length > 0 || goals.length > 0 || assets.length > 0 || liabilities.length > 0 ||
    Object.keys(extraDeposits).length > 0;
}
function checkBackupReminder() {
  if (!hasMeaningfulData()) return;
  const DAY = 24*60*60*1000;
  const now = Date.now();
  const lastDismiss = safeGet('budget_backup_reminder_dismissed_at', null);
  if (lastDismiss && (now - new Date(lastDismiss).getTime()) < BACKUP_REMINDER_SNOOZE_DAYS*DAY) return;
  const lastExport = safeGet('budget_last_export_at', null);
  const daysSinceExport = lastExport ? (now - new Date(lastExport).getTime())/DAY : Infinity;
  if (daysSinceExport >= BACKUP_REMINDER_AFTER_DAYS) showBackupReminderBanner();
}
function showBackupReminderBanner() {
  if (document.getElementById('storage-warning-banner')) return; // the data-loss warning takes priority
  if (document.getElementById('update-banner')) return; // don't stack with the update-available banner
  if (document.getElementById('backup-reminder-banner')) return; // already showing
  const banner = document.createElement('div');
  banner.id = 'backup-reminder-banner';
  banner.className = 'update-banner backup-reminder-banner';
  banner.innerHTML = `
    <span></span>
    <button class="update-banner-btn"></button>`;
  banner.querySelector('span').textContent = t('backupReminderText');
  banner.querySelector('.update-banner-btn').textContent = t('backupReminderBtn');
  banner.querySelector('.update-banner-btn').onclick = () => {
    safeSet('budget_backup_reminder_dismissed_at', new Date().toISOString());
    banner.remove();
  };
  document.body.appendChild(banner);
}

// Imported backup files are untrusted input: every id gets interpolated unescaped into
// onclick="...('${id}')" attributes when rendered. A crafted id like `x'); alert(1); //`
// would break out of that inline handler (stored XSS), so ids are stripped down to a safe
// charset here before anything from the file ever reaches localStorage/render.
function sanitizeImportedId(id, prefix) {
  const cleaned = (typeof id === 'string' ? id : String(id ?? '')).replace(/[^A-Za-z0-9_.-]/g, '');
  return cleaned || (prefix + Date.now().toString(36) + Math.random().toString(36).slice(2,7));
}
// Amount-like fields (amt, targetAmt, savedAmt, ...) are rendered unescaped into HTML
// attributes too, e.g. `value="${b.amt}"` — a crafted string like `"><img src=x onerror=...>`
// in place of a number would break out of the attribute (stored XSS) exactly like an
// unsanitized id would. Force every such field to a real number before it ever reaches
// localStorage/render.
function sanitizeNumericFields(item, fields) {
  if (!item || typeof item !== 'object') return;
  fields.forEach(f => { if (f in item) item[f] = Number(item[f]) || 0; });
}
function sanitizeIdsInArray(arr, prefix, numericFields) {
  if (!Array.isArray(arr)) return;
  arr.forEach(item => {
    if (!item || typeof item !== 'object') return;
    item.id = sanitizeImportedId(item.id, prefix);
    if (numericFields) sanitizeNumericFields(item, numericFields);
  });
}
function sanitizeImportedData(data) {
  const parseKey = (k) => { try { return JSON.parse(data[k]); } catch (e) { return undefined; } };
  if (typeof data.budget_entries === 'string') {
    const arr = parseKey('budget_entries');
    if (Array.isArray(arr)) { sanitizeIdsInArray(arr, 'e_', ['amt']); data.budget_entries = JSON.stringify(arr); }
  }
  if (typeof data.budget_settings === 'string') {
    const obj = parseKey('budget_settings');
    if (obj && typeof obj === 'object') {
      sanitizeIdsInArray(obj.bills, 'b_', ['amt']);
      sanitizeIdsInArray(obj.incomeSources, 'i_', ['amt']);
      if ('savingsTarget' in obj) obj.savingsTarget = Number(obj.savingsTarget) || 0;
      if ('savingsAdjustment' in obj) obj.savingsAdjustment = Number(obj.savingsAdjustment) || 0;
      data.budget_settings = JSON.stringify(obj);
    }
  }
  if (typeof data.budget_goals === 'string') {
    const arr = parseKey('budget_goals');
    if (Array.isArray(arr)) { sanitizeIdsInArray(arr, 'g_', ['targetAmt','savedAmt']); data.budget_goals = JSON.stringify(arr); }
  }
  if (typeof data.budget_networth === 'string') {
    const obj = parseKey('budget_networth');
    if (obj && typeof obj === 'object') {
      sanitizeIdsInArray(obj.assets, 'a_', ['amt']);
      sanitizeIdsInArray(obj.liabilities, 'l_', ['amt']);
      data.budget_networth = JSON.stringify(obj);
    }
  }
  ['budget_extra_deposits', 'budget_var_expenses'].forEach(k => {
    if (typeof data[k] !== 'string') return;
    const dict = parseKey(k);
    if (dict && typeof dict === 'object') {
      Object.keys(dict).forEach(wk => sanitizeIdsInArray(dict[wk], 'x_', ['amt']));
      data[k] = JSON.stringify(dict);
    }
  });
  return data;
}

function importData(file) {
  const reader = new FileReader();
  reader.onload = async (e) => {
    let parsed;
    try {
      parsed = JSON.parse(e.target.result);
    } catch (err) {
      await alertDialog(t('importInvalid'));
      return;
    }
    if (!parsed || parsed._app !== 'saving-plan' || typeof parsed.data !== 'object') {
      await alertDialog(t('importInvalid'));
      return;
    }
    const ok = await confirmDialog(t('importConfirm'));
    if (!ok) return;
    const sanitized = sanitizeImportedData(parsed.data);
    // Restore each known key (ignore anything unexpected)
    DATA_KEYS.forEach(k => {
      if (sanitized[k] !== undefined) safeSet(k, sanitized[k]);
    });
    location.reload(); // reload so all in-memory state re-initialises from storage
  };
  reader.onerror = async () => { await alertDialog(t('importInvalid')); };
  reader.readAsText(file);
}

function openDataMenu() {
  // Simple two-action chooser reusing the confirm dialog styling
  document.querySelectorAll('.confirm-overlay').forEach(el => el.remove());
  const overlay = document.createElement('div');
  overlay.className = 'confirm-overlay';
  overlay.innerHTML = `
    <div class="confirm-box" role="dialog" aria-modal="true" aria-labelledby="dm-title">
      <div class="confirm-message" id="dm-title" style="font-weight:600">${t('dataMenuTitle')}</div>
      <div style="font-size:12px;color:var(--muted);margin:6px 0 14px">${t('dataMenuNote')}</div>
      <div style="display:flex;flex-direction:column;gap:8px">
        <button class="confirm-btn confirm-btn-danger" id="dm-export">⬇️ ${t('exportBtn')}</button>
        <button class="confirm-btn confirm-btn-danger" id="dm-import">⬆️ ${t('importBtn')}</button>
        <button class="confirm-btn confirm-btn-cancel" id="dm-cancel">${t('cancelBtn')}</button>
      </div>
      <input type="file" id="dm-file" accept="application/json,.json" style="display:none" />
    </div>`;
  document.body.appendChild(overlay); // append before trapping focus — focus() is a no-op on a detached element
  const untrap = trapDialogFocus(overlay.querySelector('.confirm-box'), close);
  function close() { untrap(); overlay.remove(); }
  overlay.querySelector('#dm-export').onclick = () => { close(); exportData(); };
  overlay.querySelector('#dm-import').onclick = () => overlay.querySelector('#dm-file').click();
  overlay.querySelector('#dm-cancel').onclick = close;
  overlay.querySelector('#dm-file').onchange = (e) => {
    const f = e.target.files[0];
    close();
    if (f) importData(f);
  };
  overlay.onclick = (e) => { if (e.target === overlay) close(); };
}

// ── Render: week label ──
function renderWeekLabel() {
  const {monday,sunday} = getWeekDates(currentWeekOffset);
  const range = `${fmtDateShortAU(monday)}–${fmtDateShortAU(sunday)}`;
  let label;
  if (currentWeekOffset === 0) {
    label = `${t('thisWeek')} ${range}`;
  } else if (currentWeekOffset < 0) {
    label = `${Math.abs(currentWeekOffset)} ${t('weeksAgo')} ${range}`;
  } else {
    label = `${currentWeekOffset} ${t('weeksLater')} ${range}`;
  }
  document.getElementById('week-label').textContent = label;
}

// ── Render: summary ──
function renderSummary() {
  const spent      = getWeekSpent(currentWeekOffset);
  const spendLimit = weeklySpendingLimit(); // DERIVED: income - fixed - savingsTarget
  const carryover  = getCarryoverBalance(currentWeekOffset);
  const swept      = getSweptAmountForWeek(currentWeekOffset); // manually confirmed into savings — no longer spendable
  const budget     = spendLimit + carryover; // this week's actual available spending
  const remain     = budget - spent - swept;
  const over       = remain < 0;
  const pct        = budget > 0 ? Math.min((spent+swept)/budget*100, 100) : ((spent+swept) > 0 ? 100 : 0);

  document.getElementById('sum-budget').textContent = fmt(budget);
  document.getElementById('sum-spent').textContent  = fmt(spent);
  document.getElementById('sum-spent').className    = 's-value '+(over?'c-red':'c-yellow');
  document.getElementById('sum-remain').textContent = fmt(Math.abs(remain));
  document.getElementById('sum-remain').className   = 's-value '+(over?'c-red':'c-green');
  document.getElementById('sum-remain-sub').textContent = over ? t('overspentLabel') : t('stillAvailable');
  document.getElementById('bar-pct').textContent = Math.round(pct)+'%';

  // Show carryover note (living budget adjustment from prior weeks only)
  const carryEl = document.getElementById('carryover-note');
  if (carryEl) {
    if (Math.abs(carryover) < 0.01) {
      carryEl.textContent = ''; carryEl.style.display = 'none';
    } else {
      carryEl.style.display = 'block';
      carryEl.textContent = carryover > 0
        ? `${t('carryoverPositive')} +${fmt(carryover)}`
        : `${t('carryoverNegative')} ${fmt(carryover, true)}`;
      carryEl.className = 'carryover-note ' + (carryover > 0 ? 'c-green' : 'c-red');
    }
  }

  // Show a note when some of this (viewed) week's balance has already been swept to savings
  const sweptEl = document.getElementById('swept-note');
  if (sweptEl) {
    if (swept < 0.01) {
      sweptEl.textContent = ''; sweptEl.style.display = 'none';
    } else {
      sweptEl.style.display = 'block';
      sweptEl.textContent = `${t('alreadySweptNote')} $${swept.toFixed(2)}`;
      sweptEl.className = 'carryover-note c-green';
    }
  }

  // Manual "deposit into savings" box — only for the current/past week, and only when there's
  // a positive remaining balance to offer (never for a future week, never when overspent).
  const sweepBox = document.getElementById('surplus-deposit-box');
  if (sweepBox) {
    if (currentWeekOffset > 0 || remain <= 0.01) {
      sweepBox.style.display = 'none';
    } else {
      sweepBox.style.display = 'block';
      document.getElementById('sd-inp').max = remain.toFixed(2);
      document.getElementById('sd-inp').value = remain.toFixed(2);
      document.getElementById('sd-available').textContent = fmt(remain);
    }
  }

  const fill = document.getElementById('bar-fill');
  fill.style.width = pct+'%';
  fill.className = 'bar-fill'+(over?' over':'');
  document.getElementById('alert-bar').className = 'alert-bar'+(over?' show':'');

  renderCategoryBreakdown();
}

// ── Income sources (unified card list in bills tab, same interface as expenses) ──
function renderIncomeSourcesList() {
  const list = document.getElementById('income-sources-list');
  if (!list) return;

  const income = weeklyIncome();
  document.getElementById('total-income-display').textContent = fmt(income);

  list.innerHTML = settings.incomeSources.map(src => {
    const f = FREQ_OPTIONS.find(o=>o.value===src.freq)||FREQ_OPTIONS[2];
    const weekly = src.amt / f.divisor;
    const freqOpts = FREQ_OPTIONS.map(o=>`<option value="${o.value}"${o.value===src.freq?' selected':''}>${t(o.i18n)}</option>`).join('');
    return `
      <div class="bill-card" id="income-row-${src.id}">
        <div class="bill-card-top">
          <span class="emoji-cell" onclick="pickIncomeEmoji('${src.id}',this)">${escapeHtml(src.emoji)}</span>
          <input class="bill-name-inp" type="text" value="${escapeHtml(src.name)}"
                 placeholder="${t('incomeSourceNamePlaceholder')}"
                 oninput="updateIncomeSource('${src.id}','name',this.value)" />
          <button class="bill-del-btn" onclick="deleteIncomeSource('${src.id}')">🗑</button>
        </div>
        <div class="bill-card-bottom">
          <input type="number" step="0.01" value="${src.amt}" placeholder="$0" inputmode="decimal"
                 onchange="updateIncomeSource('${src.id}','amt',parseFloat(this.value)||0)"
                 onblur="updateIncomeSource('${src.id}','amt',parseFloat(this.value)||0)" />
          <select onchange="updateIncomeSource('${src.id}','freq',this.value)">${freqOpts}</select>
          <span class="weekly-cell" id="iwc-${src.id}">${fmt(weekly)}${t('perWeek')}</span>
        </div>
      </div>`;
  }).join('');
}

function addIncomeSource() {
  settings.incomeSources.push({
    id: 'i_'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),
    emoji: '💰', name: '', amt: 0, freq: 'monthly'
  });
  safeSet('budget_settings', JSON.stringify(settings));
  renderBillsTab();
  const inputs = document.querySelectorAll('#income-sources-list .bill-name-inp');
  if (inputs.length) inputs[inputs.length-1].focus();
}

async function deleteIncomeSource(id) {
  const ok = await confirmDialog(t('confirmDeleteIncome'));
  if (!ok) return;
  settings.incomeSources = settings.incomeSources.filter(s=>s.id!==id);
  safeSet('budget_settings', JSON.stringify(settings));
  renderBillsTab();
}

function updateIncomeSource(id, field, value) {
  const src = settings.incomeSources.find(s=>s.id===id); if (!src) return;
  src[field] = value;
  const f = FREQ_OPTIONS.find(o=>o.value===src.freq)||FREQ_OPTIONS[2];
  const wc = document.getElementById('iwc-'+id);
  if (wc) wc.textContent = fmt(src.amt/f.divisor)+t('perWeek');
  // Update totals without full re-render (keeps focus mid-typing)
  const income     = weeklyIncome();
  const fixed      = weeklyBills();
  const disp       = income - fixed;
  const spendLimit = weeklySpendingLimit();
  const el = document.getElementById('total-income-display');
  if (el) el.textContent = fmt(income);
  const bdInc = document.getElementById('bd-income');
  if (bdInc) bdInc.textContent = fmt(income);
  const bdDisp = document.getElementById('bd-disposable');
  if (bdDisp) bdDisp.textContent = fmt(disp);
  const bdSpend = document.getElementById('bd-spend-limit');
  if (bdSpend) bdSpend.textContent = fmt(spendLimit);
  const bdMon = document.getElementById('bd-monthly-savings');
  if (bdMon) bdMon.textContent = '≈ '+fmt(settings.savingsTarget * 4.33);
  safeSet('budget_settings', JSON.stringify(settings));
}

function pickIncomeEmoji(srcId, spanEl) {
  openEmojiPicker(spanEl, INCOME_EMOJIS, em => {
    const src = settings.incomeSources.find(x=>x.id===srcId);
    if (src) { src.emoji=em; safeSet('budget_settings',JSON.stringify(settings)); renderBillsTab(); }
  });
}

// ── Extra deposits (unified: subsidies, freelance, any extra money) ──
function renderExtraDepositList() {
  const list = document.getElementById('extra-deposit-list');
  if (!list) return;
  const items = getExtraDepositsForWeek(currentWeekOffset);

  if (!items.length) {
    list.innerHTML = `<div class="ed-empty">${t('noExtraDeposit')}</div>`;
    return;
  }

  list.innerHTML = items.map(d => `
    <div class="ed-item" id="ed-${d.id}">
      <div class="ed-row1">
        <input class="ed-desc" type="text" value="${escapeHtml(d.desc)}"
               placeholder="${t('extraDepositDescPlaceholder')}"
               oninput="updateExtraDeposit('${d.id}','desc',this.value)" />
        <input class="ed-amt" type="number" inputmode="decimal" step="0.01"
               value="${d.amt || ''}" placeholder="$0"
               onchange="updateExtraDeposit('${d.id}','amt',parseFloat(this.value)||0)"
               onblur="updateExtraDeposit('${d.id}','amt',parseFloat(this.value)||0)" />
        <button class="ed-del" onclick="deleteExtraDeposit('${d.id}')">✕</button>
      </div>
      <div class="ed-row2">
        <label class="ed-toggle">
          <input type="checkbox" ${d.spread?'checked':''}
                 onchange="updateExtraDeposit('${d.id}','spread',this.checked)" />
          <span>${t('spreadLabel')}</span>
        </label>
        <div class="ed-flow">
          <button class="ed-flow-btn ${!d.toSavings?'active':''}"
                  onclick="updateExtraDeposit('${d.id}','toSavings',false)">${t('flowSpend')}</button>
          <button class="ed-flow-btn ${d.toSavings?'active':''}"
                  onclick="updateExtraDeposit('${d.id}','toSavings',true)">${t('flowSave')}</button>
        </div>
      </div>
    </div>`).join('');
}

function refreshBillsBreakdown() {
  // Updates the budget breakdown numbers in the income & expenses tab without a full re-render
  if (document.getElementById('tab-bills').style.display === 'none') return;
  const wo         = currentWeekOffset;
  const income     = weeklyIncome();
  const spendExtra = getSpendableExtraForWeek(wo);
  const fixed      = weeklyBills();
  const varExp     = getVarExpenseForWeek(wo);
  const disp       = income + spendExtra - fixed - varExp;
  const spendLimit = weeklySpendingLimit(wo);
  const set = (id,val) => { const el=document.getElementById(id); if(el) el.textContent=val; };
  set('bd-subsidy', fmt(spendExtra));
  set('bd-var-expense', varExp > 0 ? fmt(-varExp, true) : fmt(0));
  set('bd-disposable', fmt(disp));
  set('bd-spend-limit', fmt(spendLimit));
}

// ── Variable fixed expenses (childcare etc. — deducted before spending limit) ──
function renderVarExpenseList() {
  const list = document.getElementById('var-expense-list');
  if (!list) return;
  const items = getVarExpensesForWeek(currentWeekOffset);

  if (!items.length) {
    list.innerHTML = `<div class="ed-empty">${t('noVarExpense')}</div>`;
    return;
  }

  list.innerHTML = items.map(e => `
    <div class="ed-item" id="ve-${e.id}">
      <div class="ed-row1">
        <input class="ed-desc" type="text" value="${escapeHtml(e.desc)}"
               placeholder="${t('varExpenseDescPlaceholder')}"
               oninput="updateVarExpense('${e.id}','desc',this.value)" />
        <input class="ed-amt" type="number" inputmode="decimal" step="0.01"
               value="${e.amt || ''}" placeholder="$0" style="color:var(--red)"
               onchange="updateVarExpense('${e.id}','amt',parseFloat(this.value)||0)"
               onblur="updateVarExpense('${e.id}','amt',parseFloat(this.value)||0)" />
        <button class="ed-del" onclick="deleteVarExpense('${e.id}')">✕</button>
      </div>
      <div class="ed-row2">
        <label class="ed-toggle">
          <input type="checkbox" ${e.spread?'checked':''}
                 onchange="updateVarExpense('${e.id}','spread',this.checked)" />
          <span>${t('spreadLabel')}</span>
        </label>
      </div>
    </div>`).join('');
}

function addVarExpense() {
  const key = weekKey(currentWeekOffset);
  if (!varExpenses[key]) varExpenses[key] = [];
  varExpenses[key].push({
    id: Date.now().toString(36)+Math.random().toString(36).slice(2,5),
    desc: '', amt: 0, spread: false
  });
  saveVarExpenses();
  renderVarExpenseList();
  const descs = document.querySelectorAll('#var-expense-list .ed-desc');
  if (descs.length) descs[descs.length-1].focus();
}

function deleteVarExpense(id) {
  const key = weekKey(currentWeekOffset);
  if (!varExpenses[key]) return;
  varExpenses[key] = varExpenses[key].filter(e=>e.id!==id);
  if (varExpenses[key].length === 0) delete varExpenses[key];
  saveVarExpenses();
  renderVarExpenseList();
  refreshBillsBreakdown(); renderSummary(); renderMonth();
}

function updateVarExpense(id, field, value) {
  const key = weekKey(currentWeekOffset);
  if (!varExpenses[key]) return;
  const item = varExpenses[key].find(e=>e.id===id);
  if (!item) return;
  item[field] = value;
  saveVarExpenses();
  if (field !== 'desc') { renderVarExpenseList(); refreshBillsBreakdown(); renderSummary(); renderMonth(); }
}

function addExtraDeposit() {
  const key = weekKey(currentWeekOffset);
  if (!extraDeposits[key]) extraDeposits[key] = [];
  extraDeposits[key].push({
    id: Date.now().toString(36)+Math.random().toString(36).slice(2,5),
    desc: '', amt: 0, spread: false, toSavings: false
  });
  saveExtraDeposits();
  renderExtraDepositList();
  const descs = document.querySelectorAll('#extra-deposit-list .ed-desc');
  if (descs.length) descs[descs.length-1].focus();
}

function deleteExtraDeposit(id) {
  const key = weekKey(currentWeekOffset);
  if (!extraDeposits[key]) return;
  extraDeposits[key] = extraDeposits[key].filter(e=>e.id!==id);
  if (extraDeposits[key].length === 0) delete extraDeposits[key];
  saveExtraDeposits();
  renderExtraDepositList();
  refreshBillsBreakdown(); renderSummary(); renderMonth();
}

function updateExtraDeposit(id, field, value) {
  const key = weekKey(currentWeekOffset);
  if (!extraDeposits[key]) return;
  const item = extraDeposits[key].find(e=>e.id===id);
  if (!item) return;
  item[field] = value;
  saveExtraDeposits();
  // spread/toSavings/amt all affect spending limit + savings.
  // Full re-render of the list needed for flow button / toggle visual state (except plain desc typing).
  if (field !== 'desc') { renderExtraDepositList(); refreshBillsBreakdown(); renderSummary(); renderMonth(); }
}

// ── Render: category breakdown (all categories — informational, shows where the budget went) ──
const CAT_ORDER = ['food','transport','kids','health','misc'];
function renderCategoryBreakdown() {
  const we = getWeekEntries(currentWeekOffset);
  const totals = {};
  CAT_ORDER.forEach(c => totals[c] = 0);
  we.forEach(e => { totals[e.cat] = (totals[e.cat]||0) + e.amt; });

  const grandTotal = CAT_ORDER.reduce((s,c) => s + totals[c], 0);
  const maxVal = Math.max(...CAT_ORDER.map(c => totals[c]), 1); // avoid div-by-zero for mini bars

  const list = document.getElementById('cat-breakdown-list');
  list.innerHTML = CAT_ORDER.map(c => {
    const amt = totals[c];
    const barPct = grandTotal > 0 ? Math.min((amt/maxVal)*100, 100) : 0;
    return `
      <div class="cat-row-wrap">
        <div class="cat-row">
          <span class="cat-row-icon" style="background:${CAT_COLORS[c]}"></span>
          <span class="cat-row-name">${catName(c)}</span>
          <span class="cat-row-amt">${fmt(amt)}</span>
        </div>
        <div class="cat-row-bar-track"><div class="cat-row-bar-fill" style="width:${barPct}%;background:${CAT_COLORS[c]}"></div></div>
      </div>`;
  }).join('');

  document.getElementById('cat-grand-total').textContent = fmt(grandTotal);
}

// ── Render: entries ──
function renderEntries() {
  const list = document.getElementById('entry-list');
  const we   = getWeekEntries(currentWeekOffset);
  if (!we.length) { list.innerHTML = `<div class="empty-state">${t('noEntries')}</div>`; return; }
  const sorted = [...we].sort((a,b)=>b.date.localeCompare(a.date));
  list.innerHTML = sorted.map(e=>`
    <div class="entry-item">
      <span class="e-date">${isoDisplayAU(e.date)}</span>
      <span class="e-cat-dot" style="background:${CAT_COLORS[e.cat]||'#a393a8'}"></span>
      <span class="e-desc">${escapeHtml(e.desc) || t('noDescription')}</span>
      <span class="e-cat-badge" style="background:${CAT_COLORS[e.cat]||'#a393a8'}22;color:${CAT_COLORS[e.cat]||'#a393a8'}">${catName(e.cat)}</span>
      <span class="e-amt">-${fmt(e.amt)}</span>
      <button class="e-edit" onclick="startEditEntry('${e.id}')">✏️</button>
      <button class="e-del" onclick="deleteEntry('${e.id}')">✕</button>
    </div>`).join('');
}

// ── Render: month (paginated 5-week window) ──
// monthPageOffset is the OFFSET OF THE NEWEST week shown in the current page (0 = this week).
// Previously this was hardcoded to always show weeks 0..-4 with no way to see anything older —
// changeMonthPage() below lets you page back/forward 5 weeks at a time instead.
let monthPageOffset = 0;
function changeMonthPage(delta) {
  const minOffset = Math.min(getEarliestEntryOffset(), -4); // earliest page still reaches the first real week
  const next = Math.min(0, monthPageOffset + delta * 5);
  monthPageOffset = Math.max(minOffset, next);
  renderMonth();
}
function renderMonth() {
  const list = document.getElementById('month-list');
  const rangeEl = document.getElementById('month-range-label');
  if (rangeEl) {
    const newest = getWeekDates(monthPageOffset).monday;
    const oldest = getWeekDates(monthPageOffset - 4).monday;
    rangeEl.textContent = `${fmtDateShortAU(oldest)} – ${fmtDateShortAU(newest)}`;
  }
  const prevBtn = document.getElementById('month-prev-btn');
  const nextBtn = document.getElementById('month-next-btn');
  if (nextBtn) nextBtn.disabled = monthPageOffset >= 0;
  if (prevBtn) {
    const minOffset = Math.min(getEarliestEntryOffset(), -4);
    prevBtn.disabled = monthPageOffset <= minOffset;
  }
  let html = '';
  for (let i=monthPageOffset;i>=monthPageOffset-4;i--) {
    const {monday,sunday} = getWeekDates(i);
    const spent      = getWeekSpent(i);
    const spendLimit = weeklySpendingLimit(i); // per-week limit incl. that week's subsidy
    const carryover  = getCarryoverBalance(i);
    const swept      = getSweptAmountForWeek(i);
    const budget     = spendLimit + carryover;
    const remain     = budget - spent - swept;
    const over       = remain < 0;
    const label = i===0 ? t('thisWeek') : `${Math.abs(i)} ${t('weeksAgo')}`;
    const carryNote = Math.abs(carryover) >= 0.01
      ? ` <span style="color:var(--muted)">(${t('spendingLimitLabel')} ${fmt(spendLimit)} ${carryover>0?'+':'-'} ${fmt(Math.abs(carryover))})</span>`
      : '';
    const sweptNote = swept >= 0.01
      ? ` <span style="color:var(--muted)">(${t('alreadySweptNote')} ${fmt(swept)})</span>`
      : '';
    html += `
      <div class="month-week">
        <div class="mw-header">
          <span>${label} (${fmtDateShortAU(monday)}–${fmtDateShortAU(sunday)})</span>
          <span style="color:${over?'var(--red)':'var(--green)'}">${fmt(spent)}</span>
        </div>
        <div class="mw-sub">${t('weeklyBudgetLabel')}: ${fmt(budget)}${carryNote}${sweptNote} | ${over
          ? `<span style="color:var(--red)">${t('overspendShort')} ${fmt(-remain)}</span>`
          : `<span style="color:var(--green)">${t('remainShort')} ${fmt(remain)}</span>`}
        </div>
      </div>`;
  }
  list.innerHTML = html || `<div class="empty-state">${t('noData')}</div>`;
}

// ── Render: bills tab ──
function renderBillsTab() {
  document.getElementById('savings-target-inp').value = settings.savingsTarget;

  const wo         = currentWeekOffset;
  const income     = weeklyIncome();
  const spendExtra = getSpendableExtraForWeek(wo);  // spendable extra deposits for viewed week
  const fixed      = weeklyBills();
  const varExp     = getVarExpenseForWeek(wo);       // variable fixed expenses for viewed week
  const disp       = income + spendExtra - fixed - varExp;  // disposable balance
  const spendLimit = weeklySpendingLimit(wo);       // viewed week's limit
  const monthlySav = settings.savingsTarget * 4.33;

  document.getElementById('total-income-display').textContent = fmt(income);
  document.getElementById('bd-income').textContent     = fmt(income);
  document.getElementById('bd-subsidy').textContent    = fmt(spendExtra);
  document.getElementById('bd-fixed').textContent      = fmt(-fixed, true);
  document.getElementById('bd-var-expense').textContent = varExp > 0 ? fmt(-varExp, true) : fmt(0);
  document.getElementById('bd-disposable').textContent = fmt(disp);
  document.getElementById('bd-spend-limit').textContent = fmt(spendLimit);
  document.getElementById('bd-monthly-savings').textContent = '≈ '+fmt(monthlySav);

  // Render the income sources card list
  renderIncomeSourcesList();
  // Render the extra deposits list (now lives in this tab)
  renderExtraDepositList();
  // Render the variable fixed expenses list
  renderVarExpenseList();

  const billsList = document.getElementById('bills-list');
  billsList.innerHTML = settings.bills.map(b => {
    const f = FREQ_OPTIONS.find(o=>o.value===b.freq)||FREQ_OPTIONS[2];
    const weekly = b.amt / f.divisor;
    const freqOpts = FREQ_OPTIONS.map(o=>`<option value="${o.value}"${o.value===b.freq?' selected':''}>${t(o.i18n)}</option>`).join('');
    return `
      <div class="bill-card" id="bill-row-${b.id}">
        <div class="bill-card-top">
          <span class="emoji-cell" onclick="pickEmoji('${b.id}',this)">${escapeHtml(b.emoji)}</span>
          <input class="bill-name-inp" type="text" value="${escapeHtml(b.name)}" placeholder="${t('billNamePlaceholder')}"
                 oninput="updateBill('${b.id}','name',this.value)" />
          <button class="bill-del-btn" onclick="deleteBill('${b.id}')">🗑</button>
        </div>
        <div class="bill-card-bottom">
          <input type="number" step="0.01" value="${b.amt}" placeholder="${t('amtOnlyPlaceholder')}" inputmode="decimal"
                 oninput="updateBill('${b.id}','amt',parseFloat(this.value)||0)" />
          <select onchange="updateBill('${b.id}','freq',this.value)">${freqOpts}</select>
          <span class="weekly-cell" id="wc-${b.id}">${fmt(weekly)}${t('perWeek')}</span>
        </div>
      </div>`;
  }).join('');
}

// ── Bill actions ──
function updateBill(id, field, value) {
  const b = settings.bills.find(x=>x.id===id); if (!b) return;
  b[field] = value;
  const f = FREQ_OPTIONS.find(o=>o.value===b.freq)||FREQ_OPTIONS[2];
  const wc = document.getElementById('wc-'+id);
  if (wc) wc.textContent = fmt(b.amt/f.divisor)+t('perWeek');
  const income=weeklyIncome(), fixed=weeklyBills(), disp=income-fixed, spendLimit=weeklySpendingLimit();
  document.getElementById('bd-fixed').textContent       = fmt(-fixed, true);
  document.getElementById('bd-disposable').textContent  = fmt(disp);
  document.getElementById('bd-spend-limit').textContent = fmt(spendLimit);
  document.getElementById('bd-monthly-savings').textContent = '≈ '+fmt(settings.savingsTarget*4.33);
  safeSet('budget_settings', JSON.stringify(settings));
}

function addBill() {
  settings.bills.push({ id:'b_'+Date.now().toString(36)+Math.random().toString(36).slice(2,5), emoji:'📦', name:'', amt:0, freq:'monthly' });
  safeSet('budget_settings', JSON.stringify(settings));
  renderBillsTab();
  const rows = document.querySelectorAll('.bill-name-inp');
  if (rows.length) rows[rows.length-1].focus();
}

async function deleteBill(id) {
  const ok = await confirmDialog(t('confirmDeleteBill'));
  if (!ok) return;
  settings.bills = settings.bills.filter(b=>b.id!==id);
  safeSet('budget_settings', JSON.stringify(settings));
  renderBillsTab();
}

// ── Emoji picker ──
function pickEmoji(billId, spanEl) {
  openEmojiPicker(spanEl, EMOJI_LIST, em => {
    const b = settings.bills.find(x=>x.id===billId);
    if (b) { b.emoji=em; safeSet('budget_settings',JSON.stringify(settings)); renderBillsTab(); }
  });
}

// ── Entry actions ──
function addEntry() {
  const desc = document.getElementById('inp-desc').value.trim();
  const amt  = parseFloat(document.getElementById('inp-amt').value);
  const date = document.getElementById('inp-date').value;
  const cat  = document.getElementById('inp-cat').value;
  if (!amt || amt<=0 || !date) { alertDialog(t('fillAmtDate')); return; }
  if (amt > 1000000) { alertDialog(t('amountTooLarge')); return; }
  if (editingEntryId) {
    const existing = entries.find(e => e.id === editingEntryId);
    // Entry may have been deleted (e.g. in another tab) while mid-edit — fall back to adding new.
    if (existing) { existing.desc = desc; existing.amt = amt; existing.date = date; existing.cat = cat; }
    else { entries.push({ id: editingEntryId, desc, amt, date, cat }); }
    editingEntryId = null;
    setAddFormEditingMode(false);
  } else {
    // Date.now() + random suffix avoids any (extremely unlikely) id collision on rapid double-clicks
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2,6);
    entries.push({ id, desc, amt, date, cat });
  }
  saveEntries();
  document.getElementById('inp-desc').value = '';
  document.getElementById('inp-amt').value  = '';
  renderAll();
}

// Populates the add-box form with an existing entry's values and switches it into "update"
// mode, instead of opening a separate edit dialog — reuses the same form/validation as adding.
function startEditEntry(id) {
  const e = entries.find(x => x.id === id);
  if (!e) return;
  editingEntryId = id;
  document.getElementById('inp-desc').value = e.desc || '';
  document.getElementById('inp-amt').value  = e.amt;
  document.getElementById('inp-date').value = e.date;
  document.getElementById('inp-cat').value  = e.cat;
  syncDateDisplay();
  setAddFormEditingMode(true);
  const descInp = document.getElementById('inp-desc');
  descInp.scrollIntoView({ behavior: 'smooth', block: 'center' });
  descInp.focus();
}

function cancelEditEntry() {
  editingEntryId = null;
  document.getElementById('inp-desc').value = '';
  document.getElementById('inp-amt').value  = '';
  setAddFormEditingMode(false);
}

function setAddFormEditingMode(editing) {
  const box = document.getElementById('add-box');
  const title = document.getElementById('add-title');
  const btn = document.getElementById('add-entry-btn');
  const cancelBtn = document.getElementById('cancel-edit-btn');
  if (box) box.className = 'add-box' + (editing ? ' editing' : '');
  if (title) title.textContent = editing ? t('editExpenseTitle') : t('addExpense');
  if (btn) btn.textContent = editing ? t('updateEntryBtn') : t('addEntryBtn');
  if (cancelBtn) cancelBtn.style.display = editing ? '' : 'none';
}

async function deleteEntry(id) {
  const ok = await confirmDialog(t('confirmDeleteEntry'));
  if (!ok) return;
  if (editingEntryId === id) cancelEditEntry(); // was mid-edit on the entry just deleted
  entries = entries.filter(e=>e.id!==id);
  saveEntries(); renderAll();
}

// ── Tab switch ──
// ═══════════════════════════════════════
//  SAVINGS GOALS
// ═══════════════════════════════════════

// Uses the unified weeklyIncome() for a conservative ETA projection on goals.
function getWeeklySavingsRate() {
  return settings.savingsTarget; // committed weekly savings amount (the reserved floor)
}

// Actual-balance savings method:
//   each week you actually save = savingsTarget (reserved) + (spendingLimit - actualSpent)
//   → underspend adds to savings, overspend erodes it (can go negative in a bad week)
// Only weeks with logged SPENDING entries count (a blank week isn't a real "saved" week).
// Uses getSavingsTargetForWeek() (the HISTORICAL target for past weeks), not today's live
// settings.savingsTarget — otherwise raising/lowering the target later would retroactively
// inflate/deflate every already-frozen week's contribution to the total.
// NB: this is intentionally unaffected by manual sweeps (confirmSurplusDeposit) — a week's
// surplus is already counted here as savings regardless of whether it's later swept out of the
// spendable pool, so sweeping never changes this total. Plus all extra deposits explicitly
// flagged as savings.
function getAutoAccumulatedSavings() {
  if (entries.length === 0 && Object.keys(extraDeposits).length === 0) {
    return settings.savingsAdjustment || 0;
  }

  let accumulated = 0;
  // Walk back to the actual earliest logged entry (same bound getCarryoverBalance() uses) rather
  // than a fixed window — a hardcoded 2-year cap here used to silently drop any entry older than
  // that from the total, understating savings for anyone with longer history.
  const earliestOffset = getEarliestEntryOffset();
  for (let w = earliestOffset; w <= 0; w++) {
    const weekEntries = getWeekEntries(w);
    if (weekEntries.length === 0) continue; // only weeks with actual spending logged
    const spent      = weekEntries.reduce((s,e)=>s+e.amt, 0);
    const spendLimit = weeklySpendingLimit(w);            // income + spendable extra - fixed - target
    const leftover   = spendLimit - spent;                // +ve = underspent, -ve = overspent
    accumulated += getSavingsTargetForWeek(w) + leftover; // that week's own reserved target + what's left over
  }

  // Plus all extra deposits explicitly flagged as savings (across all weeks)
  accumulated += getAllSavingsDeposits();

  // Plus a manual one-off calibration (see settings.savingsAdjustment above) so the model-derived
  // total can be nudged to match reality without chasing down every untracked transaction.
  accumulated += settings.savingsAdjustment || 0;

  return accumulated; // NB: can be negative after sustained overspending — that's the honest figure
}

function renderGoalsTab() {
  // Second card: this week's ACTUAL savings = target + (this week's effective spending limit -
  // spent this week) + savings deposits. The "effective" limit is carryover-adjusted — the exact
  // same number shown as "本週可花費上限" on the Week tab (weeklySpendingLimit + getCarryoverBalance)
  // — so the two figures never disagree. This means it's NOT simply this week's own marginal
  // contribution to getAutoAccumulatedSavings() below: that total sums every week's own
  // (non-carryover-adjusted) leftover independently, so a nonzero carryover balance makes this
  // card and the total's week-0 slice differ by that carryover amount. That's intentional — this
  // card answers "what can I actually bank this week given my current spending cap," while the
  // total answers "what's accumulated so far" week by week on its own terms.
  const twSpent      = getWeekSpent(0);
  const twLimit      = weeklySpendingLimit(0) + getCarryoverBalance(0);
  const twDeposits   = spreadContribution(getExtraDepositsForWeek, 0, d => d.toSavings);
  const twHasData    = getWeekEntries(0).length > 0;
  const thisWeekSaved = (twHasData ? getSavingsTargetForWeek(0) + (twLimit - twSpent) : 0) + twDeposits;
  const twEl = document.getElementById('goals-auto-weekly');
  twEl.textContent = fmt(thisWeekSaved, true);
  twEl.className = 'goals-summary-value ' + (thisWeekSaved >= 0 ? 'c-accent' : 'c-red');

  // Total accumulated savings (actual-balance method — can be negative after overspending)
  const autoTotal = getAutoAccumulatedSavings();
  const totalEl = document.getElementById('goals-total-saved');
  totalEl.textContent = fmt(autoTotal, true);
  totalEl.className = 'goals-summary-value ' + (autoTotal >= 0 ? 'c-green' : 'c-red');

  const adjInp = document.getElementById('savings-adjustment-inp');
  if (adjInp && document.activeElement !== adjInp) adjInp.value = Math.abs(settings.savingsAdjustment || 0);
  const adjSignBtn = document.getElementById('sa-sign-btn');
  if (adjSignBtn) {
    adjSignBtn.textContent = saAdjSign < 0 ? '−' : '+';
    adjSignBtn.classList.toggle('negative', saAdjSign < 0);
  }

  const list = document.getElementById('goals-list');
  if (!goals.length) {
    list.innerHTML = `<div class="empty-state">${t('noGoals')}</div>`;
    return;
  }

  const weeklyRate = getWeeklySavingsRate(); // for ETA calculation

  list.innerHTML = goals.map(g => {
    // auto-accumulate: goal tracks the full accumulated savings pool
    // manual: goal tracks only what was manually entered as savedAmt
    const saved = g.autoAccumulate ? autoTotal : g.savedAmt;
    const pct = g.targetAmt > 0 ? Math.max(0, Math.min(saved / g.targetAmt * 100, 100)) : 0;
    const remaining = Math.max(0, g.targetAmt - saved);
    const complete = saved >= g.targetAmt;

    // ETA calculation
    let etaText = '';
    if (complete) {
      etaText = t('goalComplete');
    } else if (weeklyRate > 0 && remaining > 0) {
      const weeksNeeded = Math.ceil(remaining / weeklyRate);
      if (weeksNeeded <= 8) {
        etaText = `${weeksNeeded} ${t('weeksToGo')}`;
      } else {
        const monthsNeeded = Math.ceil(weeksNeeded / 4.33);
        if (monthsNeeded <= 24) {
          etaText = `${monthsNeeded} ${t('monthsToGo')}`;
        } else {
          const yearsNeeded = (monthsNeeded / 12).toFixed(1);
          etaText = `${yearsNeeded} ${t('yearsToGo')}`;
        }
      }
    } else {
      etaText = t('setWeeklyBudgetFirst');
    }

    return `
      <div class="goal-card" id="goal-card-${g.id}">
        <div class="goal-card-header">
          <span class="goal-emoji-btn" onclick="pickGoalEmoji('${g.id}',this)">${escapeHtml(g.emoji)}</span>
          <input class="goal-name-inp" type="text" value="${escapeHtml(g.name)}"
                 placeholder="${t('goalNamePlaceholder')}"
                 oninput="updateGoal('${g.id}','name',this.value)" />
          <button class="goal-del-btn" onclick="deleteGoal('${g.id}')">🗑</button>
        </div>

        <div class="goal-amounts">
          <div class="goal-field">
            <div class="goal-field-label" data-i18n="goalTarget">${t('goalTarget')}</div>
            <input type="number" inputmode="decimal" step="100" value="${g.targetAmt}"
                   placeholder="$0" onchange="updateGoal('${g.id}','targetAmt',parseFloat(this.value)||0)" onblur="updateGoal('${g.id}','targetAmt',parseFloat(this.value)||0)" />
          </div>
          <div class="goal-field">
            <div class="goal-field-label">${g.autoAccumulate ? t('goalAutoSaved') : t('goalSavedSoFar')}</div>
            <input type="number" inputmode="decimal" step="10"
                   value="${g.autoAccumulate ? saved.toFixed(2) : g.savedAmt}"
                   ${g.autoAccumulate ? 'readonly style="opacity:.6"' : ''}
                   onchange="updateGoal('${g.id}','savedAmt',parseFloat(this.value)||0)" onblur="updateGoal('${g.id}','savedAmt',parseFloat(this.value)||0)" />
          </div>
        </div>

        <div class="goal-progress-wrap">
          <div class="goal-progress-label">
            <span>${fmt(saved, true)} / ${fmt(g.targetAmt)}</span>
            <span>${Math.round(pct)}%</span>
          </div>
          <div class="goal-progress-track">
            <div class="goal-progress-fill${complete?' complete':''}" style="width:${pct}%"></div>
          </div>
        </div>

        <div class="goal-meta">
          <span class="goal-remain">${t('stillNeeded')}: ${fmt(remaining)}</span>
          <span class="goal-eta">${complete ? '🎉 '+t('goalComplete') : '⏱ '+etaText}</span>
        </div>

        <div class="goal-auto-row">
          <div class="goal-auto-label">
            <span>${t('autoAccumulateLabel')}</span>
            <span class="goal-auto-sublabel">${t('autoAccumulateSub')}</span>
          </div>
          <label class="toggle-wrap">
            <input type="checkbox" ${g.autoAccumulate?'checked':''}
                   onchange="updateGoal('${g.id}','autoAccumulate',this.checked)" />
            <span class="toggle-slider"></span>
          </label>
        </div>
      </div>`;
  }).join('');
}

// Manual one-off calibration (see settings.savingsAdjustment) — nudges the accumulated-savings
// total to match reality (e.g. a bill paid as a lump sum, untracked cash spending) without having
// to log every missing transaction.
// Deliberately NOT applied on change/blur: this number quietly shifts every "累積已存" figure in
// the app, so an accidental edit (stray tap, scroll-wheel on the number input, etc.) must stay a
// no-op draft until the person explicitly presses the confirm button below.
function confirmSavingsAdjustment() {
  const adjInp = document.getElementById('savings-adjustment-inp');
  const magnitude = Math.abs(parseFloat(adjInp ? adjInp.value : 0) || 0);
  settings.savingsAdjustment = saAdjSign * magnitude;
  safeSet('budget_settings', JSON.stringify(settings));
  renderGoalsTab();
}

// Only flips the sign of the still-unconfirmed draft — must NOT call renderGoalsTab(), which
// would re-sync the input from the last CONFIRMED settings.savingsAdjustment and wipe out
// whatever magnitude the person already typed before they got to pressing confirm.
function toggleSavingsAdjustmentSign() {
  saAdjSign = saAdjSign < 0 ? 1 : -1;
  const adjSignBtn = document.getElementById('sa-sign-btn');
  if (adjSignBtn) {
    adjSignBtn.textContent = saAdjSign < 0 ? '−' : '+';
    adjSignBtn.classList.toggle('negative', saAdjSign < 0);
  }
}

function addGoal() {
  goals.push({
    id: Date.now().toString(36) + Math.random().toString(36).slice(2,5),
    emoji: '🏠',
    name: '',
    targetAmt: 0,
    savedAmt: 0,
    autoAccumulate: false,
  });
  saveGoals();
  renderGoalsTab();
  // Focus the new goal's name input
  const inputs = document.querySelectorAll('.goal-name-inp');
  if (inputs.length) inputs[inputs.length-1].focus();
}

async function deleteGoal(id) {
  const ok = await confirmDialog(t('confirmDeleteGoal'));
  if (!ok) return;
  goals = goals.filter(g => g.id !== id);
  saveGoals();
  renderGoalsTab();
}

function updateGoal(id, field, value) {
  const g = goals.find(x => x.id === id);
  if (!g) return;
  g[field] = value;
  if (field === 'autoAccumulate' && value === true) {
    // Only one goal can auto-accumulate at a time (see enforceSingleAutoAccumulateGoal above) —
    // turning this one on turns every other one off instead of letting them double-count.
    goals.forEach(other => { if (other.id !== id) other.autoAccumulate = false; });
  }
  saveGoals();
  // Partial re-render: just update summary bar and ETA without full re-render
  // (avoids losing focus mid-typing on text inputs)
  if (field === 'targetAmt' || field === 'savedAmt' || field === 'autoAccumulate') {
    renderGoalsTab(); // these changes affect calculations, full re-render needed
  }
  // name/emoji: just save, no re-render (input already shows updated value)
}

function pickGoalEmoji(goalId, spanEl) {
  openEmojiPicker(spanEl, GOAL_EMOJIS, em => {
    const g = goals.find(x => x.id === goalId);
    if (g) { g.emoji = em; saveGoals(); spanEl.textContent = em; }
  });
}

// ═══════════════════════════════════════
//  NET WORTH (Assets & Liabilities)
// ═══════════════════════════════════════

function calcTotalAssets()      { return assets.reduce((s,a)=>s+(a.amt||0),0); }
function calcTotalLiabilities() { return liabilities.reduce((s,l)=>s+(l.amt||0),0); }
function calcNetWorth()         { return calcTotalAssets() - calcTotalLiabilities(); }

function renderNetworthTab() {
  const totalA = calcTotalAssets();
  const totalL = calcTotalLiabilities();
  const nw     = calcNetWorth();

  document.getElementById('nw-total-assets').textContent      = fmt(totalA);
  document.getElementById('nw-total-liabilities').textContent = fmt(totalL);
  const nwEl = document.getElementById('nw-networth');
  nwEl.textContent  = fmt(nw, true); // show minus sign for negative net worth
  nwEl.className    = 'nw-summary-value ' + (nw >= 0 ? 'c-green' : 'c-red');

  const updEl = document.getElementById('nw-updated');
  if (networthUpdatedAt && updEl) {
    const d = new Date(networthUpdatedAt);
    updEl.textContent = t('nwLastUpdated') + ' ' + fmtDateAU(d);
  }

  // Render assets
  const aList = document.getElementById('assets-list');
  aList.innerHTML = assets.length ? assets.map(a => nwCardHTML(a, 'asset')).join('') :
    `<div class="empty-state" style="padding:16px 0">${t('noAssets')}</div>`;

  // Render liabilities
  const lList = document.getElementById('liabilities-list');
  lList.innerHTML = liabilities.length ? liabilities.map(l => nwCardHTML(l, 'liability')).join('') :
    `<div class="empty-state" style="padding:16px 0">${t('noLiabilities')}</div>`;
}

function nwCardHTML(item, type) {
  const placeholder = type === 'asset' ? t('assetNamePlaceholder') : t('liabilityNamePlaceholder');
  return `
    <div class="nw-card" id="nw-card-${item.id}">
      <span class="nw-card-emoji" onclick="pickNwEmoji('${item.id}','${type}',this)">${escapeHtml(item.emoji)}</span>
      <input class="nw-card-name" type="text" value="${escapeHtml(item.name)}"
             placeholder="${placeholder}"
             oninput="updateNwItem('${item.id}','${type}','name',this.value)" />
      <input class="nw-card-amt" type="number" inputmode="decimal" step="0.01"
             value="${item.amt || ''}" placeholder="$0"
             onchange="updateNwItem('${item.id}','${type}','amt',parseFloat(this.value)||0)"
             onblur="updateNwItem('${item.id}','${type}','amt',parseFloat(this.value)||0)" />
      <button class="nw-card-del" onclick="deleteNwItem('${item.id}','${type}')">🗑</button>
    </div>`;
}

function addAsset() {
  assets.push({ id:'a_'+Date.now().toString(36)+Math.random().toString(36).slice(2,4), emoji:'💰', name:'', amt:0 });
  saveNetworth(); renderNetworthTab();
  const inputs = document.querySelectorAll('#assets-list .nw-card-name');
  if (inputs.length) inputs[inputs.length-1].focus();
}

function addLiability() {
  liabilities.push({ id:'l_'+Date.now().toString(36)+Math.random().toString(36).slice(2,4), emoji:'💳', name:'', amt:0 });
  saveNetworth(); renderNetworthTab();
  const inputs = document.querySelectorAll('#liabilities-list .nw-card-name');
  if (inputs.length) inputs[inputs.length-1].focus();
}

async function deleteNwItem(id, type) {
  const ok = await confirmDialog(type === 'asset' ? t('confirmDeleteAsset') : t('confirmDeleteLiability'));
  if (!ok) return;
  if (type === 'asset')      assets      = assets.filter(a=>a.id!==id);
  else                       liabilities = liabilities.filter(l=>l.id!==id);
  saveNetworth(); renderNetworthTab();
}

function updateNwItem(id, type, field, value) {
  const list = type === 'asset' ? assets : liabilities;
  const item = list.find(x=>x.id===id); if (!item) return;
  item[field] = value;
  if (field === 'amt') {
    // Update totals without full re-render (keeps focus mid-typing)
    const totalA = calcTotalAssets();
    const totalL = calcTotalLiabilities();
    const nw     = calcNetWorth();
    document.getElementById('nw-total-assets').textContent      = fmt(totalA);
    document.getElementById('nw-total-liabilities').textContent = fmt(totalL);
    const nwEl = document.getElementById('nw-networth');
    nwEl.textContent = fmt(nw, true); // show minus sign for negative net worth
    nwEl.className   = 'nw-summary-value ' + (nw >= 0 ? 'c-green' : 'c-red');
  }
  saveNetworth();
}

function pickNwEmoji(id, type, spanEl) {
  const emojis = type === 'asset' ? ASSET_EMOJIS : LIABILITY_EMOJIS;
  openEmojiPicker(spanEl, emojis, em => {
    updateNwItem(id, type, 'emoji', em);
    spanEl.textContent = em;
  });
}

const TAB_IDS = ['week','month','bills','goals','networth'];
function switchTab(tab) {
  if (tab !== 'week' && editingEntryId) cancelEditEntry(); // leaving the week tab mid-edit would leave stale form state
  TAB_IDS.forEach(t => document.getElementById('tab-'+t).style.display = t===tab?'':'none');
  document.querySelectorAll('.tab').forEach((el,i) => el.className='tab'+(TAB_IDS[i]===tab?' active':''));
  if (tab==='month')    renderMonth();
  if (tab==='bills')    renderBillsTab();
  if (tab==='goals')    renderGoalsTab();
  if (tab==='networth') renderNetworthTab();
}

function changeWeek(delta) {
  if (editingEntryId) cancelEditEntry(); // navigating away mid-edit would leave stale form state
  currentWeekOffset+=delta; renderAll();
}

function renderAll() {
  renderWeekLabel(); renderSummary(); renderEntries(); renderMonth();
  // These tabs contain per-week content (extra deposits, variable expenses, this-week savings),
  // so refresh them too when they're the visible tab and the week changes.
  if (document.getElementById('tab-bills').style.display !== 'none') renderBillsTab();
  if (document.getElementById('tab-goals').style.display !== 'none') renderGoalsTab();
}

// ── Init ──
window.onload = () => {
  // Apply saved theme immediately (already set on <html> via initial attribute, but re-affirm + icon)
  document.documentElement.setAttribute('data-theme', currentTheme);

  const today = new Date();
  const dateInp = document.getElementById('inp-date');
  dateInp.value = fmtDateInp(today); // native input requires yyyy-mm-dd internally
  const minD = new Date(today); minD.setFullYear(minD.getFullYear() - 2);
  const maxD = new Date(today); maxD.setFullYear(maxD.getFullYear() + 1);
  dateInp.min = fmtDateInp(minD);
  dateInp.max = fmtDateInp(maxD);

  document.getElementById('savings-target-inp').value = settings.savingsTarget;

  dateInp.addEventListener('change', syncDateDisplay);
  dateInp.addEventListener('input', syncDateDisplay);
  syncDateDisplay();

  applyTranslations();
  renderBillsTab();
  renderAll();

  if (!storageAvailable) {
    console.warn('localStorage unavailable (private browsing?) — data will not persist.');
    showStorageWarningBanner(); // banner already fired once during early init, but DOM wasn't ready yet then — show it now
  } else {
    checkBackupReminder();
  }

  registerServiceWorker();
  setupCrossTabSync();
};

// ── Cross-tab sync ──
// All app state lives in localStorage with no server, so two tabs/windows open on the same
// origin silently drift apart: edit something in one, the other keeps showing stale data until
// manually refreshed. The 'storage' event fires in every OTHER tab (never the one that made the
// change) whenever one of our keys changes, so reload here to pick it up — the simplest correct
// fix, reusing the exact same from-scratch init path importData() already relies on after a
// restore, rather than hand-rolling a second way to repopulate every in-memory variable that could
// drift out of sync with it over time.
// Deferred (not reloaded immediately) while the user is actively typing/editing/has a dialog open,
// so a change in another tab can't yank away an in-progress edit — applied on the next focusout.
let pendingCrossTabSync = false;
function setupCrossTabSync() {
  window.addEventListener('storage', (e) => {
    if (!e.key || !DATA_KEYS.includes(e.key)) return; // ignore unrelated keys (e.g. another app on the same host)
    applyOrDeferCrossTabSync();
  });
  document.addEventListener('focusout', () => {
    if (pendingCrossTabSync) { pendingCrossTabSync = false; location.reload(); }
  });
}
function applyOrDeferCrossTabSync() {
  const activeTag = document.activeElement && document.activeElement.tagName;
  const isEditingField = activeTag === 'INPUT' || activeTag === 'SELECT' || activeTag === 'TEXTAREA';
  const dialogOpen = !!document.querySelector('.confirm-overlay');
  if (isEditingField || dialogOpen || editingEntryId) { pendingCrossTabSync = true; return; }
  location.reload();
}

// ── PWA: Service Worker registration + update detection ──
// This is what makes "Add to Home Screen" actually pick up new code after you push
// changes to GitHub, instead of being stuck on whatever version was cached at install time.
function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return; // unsupported browser — silently skip, app still works

  navigator.serviceWorker.register('./sw.js').then((registration) => {
    // Check for an updated service worker every time the app is opened/focused
    registration.addEventListener('updatefound', () => {
      const newWorker = registration.installing;
      if (!newWorker) return;
      newWorker.addEventListener('statechange', () => {
        // 'installed' + an existing controller means this is an UPDATE, not the first install
        if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
          showUpdateBanner();
        }
      });
    });

    // Also actively check for updates whenever the user re-opens/focuses the app
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') registration.update();
    });
  }).catch((err) => {
    console.warn('Service worker registration failed:', err);
  });

  // When the new service worker takes over, reload once to get the fresh page content
  let refreshing = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (refreshing) return;
    refreshing = true;
    window.location.reload();
  });
}

function showUpdateBanner() {
  if (document.getElementById('update-banner')) return; // already showing
  const banner = document.createElement('div');
  banner.id = 'update-banner';
  banner.className = 'update-banner';
  banner.innerHTML = `
    <span></span>
    <button class="update-banner-btn"></button>`;
  banner.querySelector('span').textContent = t('newVersionAvailable');
  banner.querySelector('.update-banner-btn').textContent = t('updateNowBtn');
  banner.querySelector('.update-banner-btn').onclick = () => {
    navigator.serviceWorker.getRegistration().then((reg) => {
      if (reg && reg.waiting) reg.waiting.postMessage({ type: 'SKIP_WAITING' });
    });
  };
  document.body.appendChild(banner);
}

// Visible warning shown the moment ANY localStorage read/write fails (see markStorageUnavailable
// above) — e.g. private browsing, storage disabled, or quota exceeded. Previously this was only
// ever logged to the console once at load, so a write failure mid-session (the far more likely
// case — quota filling up after months of use) gave the user no indication at all that their data
// had stopped being saved. Dismissible, but will reappear on the next failed write, since that
// means the underlying problem is still happening.
function showStorageWarningBanner() {
  if (!document.body) return; // called before DOM ready — markStorageUnavailable's console.warn still fires
  if (document.getElementById('storage-warning-banner')) return; // already showing
  const banner = document.createElement('div');
  banner.id = 'storage-warning-banner';
  banner.className = 'update-banner storage-warning-banner';
  banner.innerHTML = `
    <span></span>
    <button class="update-banner-btn"></button>`;
  banner.querySelector('span').textContent = t('storageUnavailableWarning');
  banner.querySelector('.update-banner-btn').textContent = t('storageWarningDismiss');
  banner.querySelector('.update-banner-btn').onclick = () => banner.remove();
  document.body.appendChild(banner);
}
