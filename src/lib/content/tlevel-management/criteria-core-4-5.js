/**
 * Core Content sections 4 and 5 — Finance (printed pages 64-66) and Policies and
 * Procedures (printed pages 67-68).
 *
 * 4.5 prints "se1ng spending limits": the specification itself prints the digit
 * one. It is reproduced exactly, because coverage is matched against this text.
 *
 * 5.1 prints no Range statement, so it carries has_explicit_range: false and no
 * `range` property at all. Its learning requirements are its coverage target set.
 */

export const CORE_CRITERIA_SECTIONS_4_5 = [
  {
    ref: "4.1",
    section: 4,
    section_name: "Finance",
    title: "Common terms used in financial reporting.",
    has_explicit_range: true,
    range: [
      "Terms - Sales turnover, revenue, profit and loss, accounting period, balance, gross profit, net profit, break-even point, income statement, balance sheet, adjustment, stakeholders, costs, assets, liabilities, cash flow, corporation tax, income tax, VAT, profit margins, retained profit.",
    ],
    learning_requirements: [
      "The range of common terms used in financial reporting term.",
      "The importance of understanding the meaning of terms used in financial reporting.",
      "The importance of applying each term correctly in its organisational context and the potential impact of misunderstanding terms in relation to financial reporting.",
    ],
    source_page: "64",
  },
  {
    ref: "4.2",
    section: 4,
    section_name: "Finance",
    title: "The role and purpose of financial reporting.",
    has_explicit_range: true,
    range: [
      "Role - Track, analyse and report on financial activities, take snapshot of metrics, manage financial health of organisation.",
      "Purpose - To report on business income, examine resource usage, forecast and manage cash flow, monitor business performance, aid decision making, enable informed actions.",
    ],
    learning_requirements: [
      "The role of financial reporting to organisations.",
      "The different areas of financial reporting and how these differ (e.g., income/sales and spend/costs).",
      "The range of report types including balance sheets, profit and loss accounts, management accounts, year-end reporting, and cash flow.",
      "The purpose of financial reporting.",
      "The importance of financial reporting and its accuracy.",
      "Basic profit and loss calculations, including gross and net profit and profit margins. How they are calculated using different formulae.",
      "The concept of and calculation of break-even point.",
      "How financial reports are generated e.g., from accounting software, spreadsheets, and business in-house templates.",
    ],
    source_page: "64-65",
  },
  {
    ref: "4.3",
    section: 4,
    section_name: "Finance",
    title: "Sources of finance for different types of organisations.",
    has_explicit_range: true,
    range: [
      "Internal sources - Savings, retained profit, selling assets, owners' capital.",
      "External sources - Private equity, bank loans, credit cards, overdrafts, cash advances, crowd funding, investor funding – shareholders, venture capitalists, angel investors, grant funding, invoice factoring, donations, leasing, hire purchase.",
      "Organisations - Sole Trader, Partnership, Public Limited Company (PLC), Private Limited Company, Charity, Social Enterprise.",
    ],
    learning_requirements: [
      "Different types of finance available and reasons why these are accessed by organisations.",
      "The advantages and disadvantages of using any form of finance (internal or external) for an organisation. The risks associated with certain types of finance (e.g., bank loans and credit cards).",
      "The reasons why organisations may need additional finance, and considerations for the speed of obtaining the finance.",
    ],
    source_page: "65",
  },
  {
    ref: "4.4",
    section: 4,
    section_name: "Finance",
    title: "Different forms of expenditure.",
    has_explicit_range: true,
    range: [
      "Expenditure - Staff payroll including employer pension contributions, bank fees and interest fees, premises rent, general utilities (electricity, gas, water and internet), insurance, company vehicles, materials/machinery/equipment, software.",
    ],
    learning_requirements: [
      "The range of expenditure that may occur within organisations.",
      "How the occurrence of different expenditure varies depending on the size and purpose of the organisation.",
      "The definition and purpose of capital expenditure and examples of types of capital purchases made by organisation (e.g., ICT infrastructure, plant machinery).",
      "Definitions of fixed and variable costs. Examples of different fixed and variable costs in an organisation. The reasons why fixed and variable costs have different influences on overall expenditure.",
    ],
    source_page: "65-66",
  },
  {
    ref: "4.5",
    section: 4,
    section_name: "Finance",
    title: "How revenue and expenditure (including cash and profit) are tracked and controlled.",
    has_explicit_range: true,
    range: [
      "Tracked and controlled - Double entry bookkeeping, budgeting, reporting (including balance sheets and profit and loss accounts/income statements), se1ng spending limits, auditing.",
    ],
    learning_requirements: [
      "The importance of tracking and controlling revenue and expenditure for an organisation and the risks associated with poor management of revenue and expenditure (e.g., reputational, financial difficulty, legal).",
      "The use of double-entry bookkeeping, that every entry to an account requires a corresponding and opposite entry to a different account (debit and credit).",
      "The use and importance of budgeting for an organisation, how organisations can use budgeting to develop forecasts, how budgets are controlled by using KPI’s and management accounts, the time-period of budgets such as weekly, monthly, or yearly.",
      "Process of spend authorisation and the importance of having a clear authorisation process in an organisation.",
      "How audits are used to control revenue and expenditure – both internally (in-house) and externally (e.g., through an outside financial organisation).",
      "How software can be used to assist the tracking and controlling of revenue and expenditure.",
    ],
    source_page: "66",
  },
  {
    ref: "5.1",
    section: 5,
    section_name: "Policies and Procedures",
    title: "How organisations develop policies and procedures and why.",
    // No Range is printed for this criterion, so the property is absent.
    has_explicit_range: false,
    learning_requirements: [
      "The difference between an organisation’s policy (e.g., code of conduct, health and safety, diversity, and inclusion) and procedures (e.g., complaints, on-boarding, workplace safety).",
      "The features and characteristics of policies and procedures.",
      "The purpose of having policies and procedures for an organisation, to include: • Supporting consistent workflows. • Maintain equality. • Formalisation of processes. • Compliance with legal and regulatory obligations.",
      "The different types of policies and procedures developed by different organisation types (profit, not-for-profit, social enterprise, philanthropy), and the reason for these.",
      "The process organisations use to develop policies and procedures and the role of meetings, consultations with staff, consultations with unions (if applicable) and board feedback. How new policies or procedures are approved.",
      "The different policies and procedures that are required by law such as health and safety, and how these differ to non-mandatory policies and procedures that exist, such as guidelines.",
      "The potential impact policies and procedures have on staff and the organisation and how the impacts are assessed.",
    ],
    source_page: "67",
  },
  {
    ref: "5.2",
    section: 5,
    section_name: "Policies and Procedures",
    title: "Establishing and Monitoring Key Performance Indicators (KPIs).",
    has_explicit_range: true,
    range: [
      "Measurement methods - Identifying high and low KPIs, RAG rating each KPI, comparison to previous KPI, metrics, visualisations.",
    ],
    learning_requirements: [
      "The reasons organisations use KPI’s e.g., strategic, financial, operational goals compared to those of other businesses within the same sector.",
      "The different methods for measuring KPI’s and how they are set by organisations.",
      "How and why organisations develop, track, measure and report on KPI’s, including the tools that can be used to assist with compiling KPI data, including data visualisation and conditional reporting.",
      "How KPI’s are cascaded to staff/departments and the way they influence performance targets.",
      "How organisations use performance monitoring processes to measure the achievement of KPIs.",
    ],
    source_page: "68",
  },
];