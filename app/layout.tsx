import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Ideas from: Smart Contract Auditor AI',
  description: '[
  {
    "title": "Smart Contract Insurance AI",
    "one_liner": "An AI that assesses smart contract risk and offers tailored insurance solutions.",
    "why_now": "The rise of DeFi and NFT platforms creates a pressing need for contract security assurances.",
    "novel_mechanism": "Combining risk assessment algorithms with machine learning models to predict potential vulnerabilities.",
    "ai_stack": [
      "Claude/GPT",
      "RAG",
      "Agents"
    ],
    "edge_use_cases": [
      "Insurance underwriters using AI insights to set premiums.",
      "DeFi platforms integrating real-time insurance quotes based on contract code."
    ],
    "blue_ocean": true,
    "execution_72h": {
      "mvp_scope": [
        "Risk assessment engine",
        "Insurance quote generation",
        "User dashboard"
      ],
      "tools": [
        "Next.js",
        "Supabase",
        "Stripe"
      ],
      "data_bootstrap": [
        "synthetic risk data via LLM",
        "public blockchain data"
      ],
      "risk": [
        "Regulatory uncertainty",
        "Market adoption"
      ],
      "mitigation": [
        "Consult with legal experts",
        "Engage early adopters for feedback"
      ]
    },
    "go_to_market": {
      "hooks": [
        "Interactive risk calculator",
        "Case studies of successful audits"
      ],
      "channels": [
        "ProductHunt",
        "X",
        "Telegram"
      ],
      "pricing": {
        "free": "Basic risk assessments",
        "pro": "$49/month for detailed insights",
        "business": "$199/month for enterprise solutions"
      }
    },
    "moat": [
      "Data network effect",
      "First-mover advantage in niche insurance",
      "Integration with major blockchain platforms"
    ],
    "scores": {
      "novelty": 8,
      "72h_feasibility": 7,
      "revenue_potential": 9,
      "defensibility": 7
    },
    "total_score": 31,
    "reasoning": "This idea addresses an urgent market need by providing a unique service that integrates insurance and AI, offering a compelling reason for blockchain projects to prioritize smart contract safety."
  }
]',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className={inter.className}>{children}</body>
    </html>
  )
}