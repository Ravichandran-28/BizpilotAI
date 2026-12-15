# UI Design Specifications & Wireframe Layouts

## Design Philosophy & Aesthetics
The UI/UX is modeled after enterprise analytics platforms including Microsoft Power BI, Notion AI, Tableau, and Salesforce CRM Analytics.

### Design System Tokens
- **Color Palette**:
  - Dark Background: `#0b0f19` (Slate 950)
  - Card Surfaces: `#111827` (Slate 900)
  - Border Accents: `#1f2937` (Slate 800)
  - Brand Primary Accent: `#3b82f6` (Royal Blue)
  - Success / Growth Accent: `#10b981` (Emerald)
  - AI Assistant Accent: `#6366f1` (Indigo)
  - Danger / Fraud Accent: `#f43f5e` (Rose)
- **Glassmorphic Surface Effect**:
  - `backdrop-filter: blur(16px);`
  - `background: rgba(17, 24, 39, 0.75);`
  - `border: 1px solid rgba(255, 255, 255, 0.08);`
- **Typography**:
  - Headings: *Outfit* (Google Font)
  - Body & Data Grids: *Inter* (Google Font)

---

## Wireframe Layout Structure

```
+-----------------------------------------------------------------------------------+
|  [Logo] Business Agent |  Search: [ Ask NL Query... ]    [Status]  [Theme] [Export] |
+------------------------+----------------------------------------------------------+
|  NAVIGATION SIDEBAR    |  MODULE CONTENT VIEWPORT                                 |
|                        |                                                          |
|  - Executive Dashboard |  +----------------------------------------------------+  |
|  - AI Business Agent   |  | TOP KPI CARDS (Revenue, Profit, Orders, Retention) |  |
|  - Natural Language    |  +----------------------------------------------------+  |
|                        |                                                          |
|  - Sales Analytics     |  +------------------------------+ +--------------------+  |
|  - Customer Analytics  |  | Revenue & Profit Trend Chart | | Sales by Region    |  |
|  - Finance Dashboard   |  +------------------------------+ +--------------------+  |
|  - Inventory Intel     |                                                          |
|                        |  +------------------------------+ +--------------------+  |
|  - Fraud Detection     |  | Solution Performance Table   | | Sales Funnel       |  |
|  - Predictive ML       |  +------------------------------+ +--------------------+  |
|  - Recommendation      |                                                          |
|  - Executive Reports   |                                                          |
|                        |                                                          |
|  [ Profile: CEO ]      |                                                          |
+------------------------+----------------------------------------------------------+
```
